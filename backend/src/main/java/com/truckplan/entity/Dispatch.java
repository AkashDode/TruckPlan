
package com.truckplan.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "dispatches")
public class Dispatch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Dispatch details
    private String loadNumber;

    @Column(nullable = false)
    private String customerName;

    @Column(nullable = false)
    private String origin;

    @Column(nullable = false)
    private String destination;

    private String route;

    private String driverName;

    private String truckNumber;

    private String status;

    private LocalDate dispatchDate;

    // Tender document metadata
    private String tenderFileName;

    private String tenderFilePath;

    private LocalDateTime createdAt;

    public Dispatch() {
    }

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();

        if (status == null || status.isBlank()) {
            status = "PENDING";
        }
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public String getLoadNumber() {
        return loadNumber;
    }

    public void setLoadNumber(String loadNumber) {
        this.loadNumber = loadNumber;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getOrigin() {
        return origin;
    }

    public void setOrigin(String origin) {
        this.origin = origin;
    }

    public String getDestination() {
        return destination;
    }

    public void setDestination(String destination) {
        this.destination = destination;
    }

    public String getRoute() {
        return route;
    }

    public void setRoute(String route) {
        this.route = route;
    }

    public String getDriverName() {
        return driverName;
    }

    public void setDriverName(String driverName) {
        this.driverName = driverName;
    }

    public String getTruckNumber() {
        return truckNumber;
    }

    public void setTruckNumber(String truckNumber) {
        this.truckNumber = truckNumber;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDate getDispatchDate() {
        return dispatchDate;
    }

    public void setDispatchDate(LocalDate dispatchDate) {
        this.dispatchDate = dispatchDate;
    }

    public String getTenderFileName() {
        return tenderFileName;
    }

    public void setTenderFileName(String tenderFileName) {
        this.tenderFileName = tenderFileName;
    }

    public String getTenderFilePath() {
        return tenderFilePath;
    }

    public void setTenderFilePath(String tenderFilePath) {
        this.tenderFilePath = tenderFilePath;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
