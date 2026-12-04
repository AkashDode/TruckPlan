
package com.truckplan.controller;

import com.truckplan.entity.Dispatch;
import com.truckplan.repository.DispatchRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.MediaTypeFactory;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.UUID;
import java.util.Locale;

@RestController
@RequestMapping("/api/dispatches")
@CrossOrigin(origins = "*")
public class DispatchController {

    private final DispatchRepository dispatchRepository;

    @Value("${truckplan.upload-dir:./uploads/tenders}")
    private String uploadDirectory;

    private static final long MAX_FILE_SIZE = 10L * 1024 * 1024;

    private static final List<String> ALLOWED_EXTENSIONS =
            List.of("pdf", "doc", "docx", "jpg", "jpeg", "png");

    public DispatchController(DispatchRepository dispatchRepository) {
        this.dispatchRepository = dispatchRepository;
    }

    /* =========================
       GET ALL DISPATCHES
    ========================= */

    @GetMapping
    public ResponseEntity<List<Dispatch>> getAllDispatches() {
        return ResponseEntity.ok(dispatchRepository.findAll());
    }

    /* =========================
       GET DISPATCH BY ID
    ========================= */

    @GetMapping("/{id}")
    public ResponseEntity<Dispatch> getDispatchById(
            @PathVariable Long id) {

        return dispatchRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /* =========================
       CREATE DISPATCH
    ========================= */

    @PostMapping
    public ResponseEntity<Dispatch> createDispatch(
            @RequestBody Dispatch dispatch) {

        Dispatch saved = dispatchRepository.save(dispatch);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    /* =========================
       UPDATE DISPATCH
    ========================= */

    @PutMapping("/{id}")
    public ResponseEntity<Dispatch> updateDispatch(
            @PathVariable Long id,
            @RequestBody Dispatch updatedDispatch) {

        return dispatchRepository.findById(id)
                .map(existing -> {

                    existing.setLoadNumber(updatedDispatch.getLoadNumber());
                    existing.setCustomerName(updatedDispatch.getCustomerName());
                    existing.setOrigin(updatedDispatch.getOrigin());
                    existing.setDestination(updatedDispatch.getDestination());
                    existing.setRoute(updatedDispatch.getRoute());
                    existing.setDriverName(updatedDispatch.getDriverName());
                    existing.setTruckNumber(updatedDispatch.getTruckNumber());
                    existing.setStatus(updatedDispatch.getStatus());
                    existing.setDispatchDate(updatedDispatch.getDispatchDate());

                    // Do not overwrite existing tender metadata
                    // through the JSON dispatch update.

                    Dispatch saved = dispatchRepository.save(existing);

                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    /* =========================
       DELETE DISPATCH
    ========================= */

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDispatch(
            @PathVariable Long id) {

        return dispatchRepository.findById(id)
                .map(dispatch -> {

                    deleteStoredFile(dispatch.getTenderFilePath());

                    dispatchRepository.delete(dispatch);

                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    /* =========================
       UPLOAD / REPLACE TENDER
    ========================= */

    @PostMapping(
            value = "/{id}/tender",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<?> uploadTender(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {

        Dispatch dispatch = dispatchRepository.findById(id).orElse(null);

        if (dispatch == null) {
            return ResponseEntity.notFound().build();
        }

        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Please select a tender document.");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            return ResponseEntity.badRequest()
                    .body("File size must not exceed 10 MB.");
        }

        String originalName = StringUtils.cleanPath(
                file.getOriginalFilename() == null
                        ? ""
                        : file.getOriginalFilename()
        );

        String extension = getExtension(originalName);

        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            return ResponseEntity.badRequest()
                    .body("Only PDF, DOC, DOCX, JPG, JPEG and PNG files are allowed.");
        }

        Path uploadRoot = getUploadRoot();
        String storedName = UUID.randomUUID() + "." + extension;
        Path destination = uploadRoot.resolve(storedName).normalize();

        try {
            Files.createDirectories(uploadRoot);

            Files.copy(
                    file.getInputStream(),
                    destination,
                    StandardCopyOption.REPLACE_EXISTING
            );

            String oldPath = dispatch.getTenderFilePath();

            dispatch.setTenderFileName(originalName);
            dispatch.setTenderFilePath(storedName);

            try {
                dispatchRepository.save(dispatch);
            } catch (Exception databaseError) {
                Files.deleteIfExists(destination);
                throw databaseError;
            }

            // Remove previous file only after the new file is saved.
            deleteStoredFile(oldPath);

            return ResponseEntity.ok(dispatch);

        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Unable to store tender document.");
        }
    }

    /* =========================
       VIEW / DOWNLOAD TENDER
    ========================= */

    @GetMapping("/{id}/tender")
    public ResponseEntity<Resource> viewTender(
            @PathVariable Long id) {

        Dispatch dispatch = dispatchRepository.findById(id).orElse(null);

        if (dispatch == null || dispatch.getTenderFilePath() == null) {
            return ResponseEntity.notFound().build();
        }

        Path filePath = getUploadRoot()
                .resolve(dispatch.getTenderFilePath())
                .normalize();

        if (!filePath.startsWith(getUploadRoot())
                || !Files.exists(filePath)
                || !Files.isRegularFile(filePath)) {
            return ResponseEntity.notFound().build();
        }

        Resource resource = new FileSystemResource(filePath);

        MediaType mediaType = MediaTypeFactory
                .getMediaType(resource)
                .orElse(MediaType.APPLICATION_OCTET_STREAM);

        ContentDisposition disposition = ContentDisposition
                .inline()
                .filename(dispatch.getTenderFileName(), StandardCharsets.UTF_8)
                .build();

        return ResponseEntity.ok()
                .contentType(mediaType)
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        disposition.toString()
                )
                .body(resource);
    }

    /* =========================
       DELETE TENDER ONLY
    ========================= */

    @DeleteMapping("/{id}/tender")
    public ResponseEntity<?> deleteTender(
            @PathVariable Long id) {

        Dispatch dispatch = dispatchRepository.findById(id).orElse(null);

        if (dispatch == null) {
            return ResponseEntity.notFound().build();
        }

        String storedPath = dispatch.getTenderFilePath();

        dispatch.setTenderFileName(null);
        dispatch.setTenderFilePath(null);

        dispatchRepository.save(dispatch);

        deleteStoredFile(storedPath);

        return ResponseEntity.noContent().build();
    }

    /* =========================
       FILE HELPERS
    ========================= */

    private Path getUploadRoot() {
        return Paths.get(uploadDirectory)
                .toAbsolutePath()
                .normalize();
    }

    private String getExtension(String filename) {
        int dot = filename.lastIndexOf('.');

        if (dot < 0 || dot == filename.length() - 1) {
            return "";
        }

        return filename.substring(dot + 1).toLowerCase(Locale.ROOT);
    }

    private void deleteStoredFile(String storedName) {
        if (storedName == null || storedName.isBlank()) {
            return;
        }

        try {
            Path root = getUploadRoot();
            Path file = root.resolve(storedName).normalize();

            if (file.startsWith(root)) {
                Files.deleteIfExists(file);
            }
        } catch (IOException e) {
            System.err.println(
                    "Unable to delete stored tender: " + e.getMessage()
            );
        }
    }
}
