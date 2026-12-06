
package com.truckplan;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Scanner;

public class CreateAdmin {

    private static final String DB_URL =
            "jdbc:mysql://localhost:3306/truckplan_db";

    private static final String DB_USER = "truckplan_user";

    // Replace with your actual MySQL password
    private static final String DB_PASSWORD = "TruckPlan@123";

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        System.out.println("================================");
        System.out.println("     TRUCKPLAN ADMIN CREATOR");
        System.out.println("================================");

        System.out.print("Enter Admin Full Name: ");
        String fullName = scanner.nextLine();

        System.out.print("Enter Admin Email: ");
        String email = scanner.nextLine().trim();

        System.out.print("Enter Admin Password: ");
        String password = scanner.nextLine();

        if (fullName.isBlank() || email.isBlank()
                || password.length() < 12) {
            System.out.println(
                    "Invalid details. Password must be at least 12 characters."
            );
            scanner.close();
            return;
        }

        BCryptPasswordEncoder encoder =
                new BCryptPasswordEncoder();

        String hashedPassword = encoder.encode(password);

        String checkSql =
                "SELECT id FROM users WHERE email = ?";

        String insertSql =
                "INSERT INTO users " +
                "(created_at, email, full_name, password, role) " +
                "VALUES (NOW(), ?, ?, ?, 'ADMIN')";

        try (Connection connection = DriverManager.getConnection(
                DB_URL, DB_USER, DB_PASSWORD)) {

            try (PreparedStatement check =
                         connection.prepareStatement(checkSql)) {

                check.setString(1, email);

                try (ResultSet result = check.executeQuery()) {

                    if (result.next()) {
                        System.out.println(
                                "An account with this email already exists."
                        );
                        return;
                    }
                }
            }

            try (PreparedStatement insert =
                         connection.prepareStatement(insertSql)) {

                insert.setString(1, email);
                insert.setString(2, fullName);
                insert.setString(3, hashedPassword);

                int rows = insert.executeUpdate();

                if (rows > 0) {
                    System.out.println(
                            "\nAdmin account created successfully!"
                    );
                    System.out.println("Email: " + email);
                    System.out.println("Role: ADMIN");
                }
            }

        } catch (SQLException e) {
            System.err.println(
                    "Database error: " + e.getMessage()
            );
        } finally {
            scanner.close();
        }
    }
}
