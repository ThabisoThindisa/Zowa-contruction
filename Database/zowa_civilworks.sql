-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 15, 2026 at 12:32 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `zowa_civilworks`
--

-- --------------------------------------------------------

--
-- Table structure for table `auth_users`
--

CREATE TABLE `auth_users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(254) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `auth_users`
--

INSERT INTO `auth_users` (`id`, `name`, `email`, `password_hash`, `created_at`) VALUES
(1, 'Thabiso thindisa', 'thabiso@zowa.co.za', '$2b$12$YZBI9ybJ4LCE5EHM5rdgw.nCn.7Qk3otdQ6rK4SxzyeOM2k22j/Vq', '2026-12-09 13:29:09');

-- --------------------------------------------------------

--
-- Table structure for table `boqitems`
--

CREATE TABLE `boqitems` (
  `BOQItemID` int(11) NOT NULL,
  `ProjectID` int(11) NOT NULL,
  `ItemDescription` varchar(255) NOT NULL,
  `Unit` varchar(50) DEFAULT NULL,
  `Quantity` decimal(18,2) NOT NULL,
  `UnitPrice` decimal(18,2) NOT NULL,
  `TotalPrice` decimal(37,2) GENERATED ALWAYS AS (`Quantity` * `UnitPrice`) STORED
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `heavyvehiclerequests`
--

CREATE TABLE `heavyvehiclerequests` (
  `VehicleRequestID` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `ProjectID` int(11) DEFAULT NULL,
  `VehicleType` varchar(150) NOT NULL,
  `MachineryDescription` longtext DEFAULT NULL,
  `Quantity` int(11) DEFAULT 1,
  `RatePerDay` decimal(10,2) NOT NULL DEFAULT 0.00,
  `RequestPurpose` longtext DEFAULT NULL,
  `WorkLocation` varchar(255) DEFAULT NULL,
  `RequiredStartDate` date DEFAULT NULL,
  `RequiredEndDate` date DEFAULT NULL,
  `RequestStatus` varchar(50) DEFAULT 'Pending',
  `RequestDate` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `maintenancecosts`
--

CREATE TABLE `maintenancecosts` (
  `MaintenanceCostID` int(11) NOT NULL,
  `ProjectID` int(11) NOT NULL,
  `MaintenanceType` varchar(150) NOT NULL,
  `Description` longtext DEFAULT NULL,
  `LabourCost` decimal(18,2) DEFAULT 0.00,
  `MaterialCost` decimal(18,2) DEFAULT 0.00,
  `EquipmentCost` decimal(18,2) DEFAULT 0.00,
  `OtherCosts` decimal(18,2) DEFAULT 0.00,
  `TotalCost` decimal(19,2) GENERATED ALWAYS AS (coalesce(`LabourCost`,0.00) + coalesce(`MaterialCost`,0.00) + coalesce(`EquipmentCost`,0.00) + coalesce(`OtherCosts`,0.00)) STORED,
  `MaintenanceDate` date DEFAULT NULL,
  `CreatedAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `projectimages`
--

CREATE TABLE `projectimages` (
  `ImageID` int(11) NOT NULL,
  `ProjectID` int(11) NOT NULL,
  `ImageName` varchar(255) DEFAULT NULL,
  `ImageURL` varchar(500) NOT NULL,
  `ImageDescription` varchar(255) DEFAULT NULL,
  `UploadedAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `ProjectID` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `ProjectName` varchar(200) NOT NULL,
  `ProjectDescription` longtext DEFAULT NULL,
  `Location` varchar(255) DEFAULT NULL,
  `StartDate` date DEFAULT NULL,
  `EndDate` date DEFAULT NULL,
  `ProjectStatus` varchar(50) DEFAULT 'Pending',
  `Budget` decimal(18,2) DEFAULT NULL,
  `CreatedAt` datetime DEFAULT current_timestamp(),
  `Category` varchar(100) NOT NULL DEFAULT 'Road Construction & Maintenance'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`ProjectID`, `user_id`, `ProjectName`, `ProjectDescription`, `Location`, `StartDate`, `EndDate`, `ProjectStatus`, `Budget`, `CreatedAt`, `Category`) VALUES
(1, NULL, 'Rural Road Construction', 'Construction of rural access roads and gravel road improvements.', 'Mookgophong, Limpopo', '2026-01-15', '2026-06-30', 'Completed', 2500000.00, '2026-12-09 10:45:19', 'Road Construction & Maintenance'),
(2, NULL, 'Road Rehabilitation', 'Repairing damaged roads, potholes and resurfacing.', 'Polokwane, Limpopo', '2026-03-01', '2026-09-30', 'In Progress', 3800000.00, '2026-12-09 10:45:19', 'Road Construction & Maintenance'),
(3, NULL, 'Municipal Road Maintenance', 'Grading and maintenance of municipal roads.', 'Mokopane, Limpopo', '2026-04-01', '2026-12-15', 'Pending', 1800000.00, '2026-12-09 10:45:19', 'Road Construction & Maintenance'),
(4, NULL, 'Stormwater Drainage Installation', 'Installation of stormwater pipes and drainage channels.', 'Polokwane, Limpopo', '2026-02-01', '2026-07-30', 'Completed', 1600000.00, '2026-12-09 10:45:19', 'Stormwater Management'),
(5, NULL, 'Flood Control Infrastructure', 'Construction of stormwater structures to prevent flooding.', 'Mokopane, Limpopo', '2026-04-15', '2026-11-30', 'In Progress', 3200000.00, '2026-12-09 10:45:19', 'Stormwater Management'),
(6, NULL, 'Stormwater Channel Rehabilitation', 'Repair and rehabilitation of existing drainage channels.', 'Mookgophong, Limpopo', '2026-06-01', '2026-10-30', 'Pending', 950000.00, '2026-12-09 10:45:19', 'Stormwater Management'),
(7, NULL, 'Water Pipeline Installation', 'Installation of water distribution pipelines.', 'Mokopane, Limpopo', '2026-01-10', '2026-08-30', 'Completed', 2900000.00, '2026-12-09 10:45:19', 'Water Infrastructure'),
(8, NULL, 'Water Reservoir Construction', 'Construction of a reinforced concrete water reservoir.', 'Polokwane, Limpopo', '2026-03-15', '2027-01-30', 'In Progress', 6500000.00, '2026-12-09 10:45:19', 'Water Infrastructure'),
(9, NULL, 'Water Reticulation Project', 'Extension of water infrastructure to residential communities.', 'Bela-Bela, Limpopo', '2026-05-01', '2026-12-30', 'Pending', 3700000.00, '2026-12-09 10:45:19', 'Water Infrastructure');

-- --------------------------------------------------------

--
-- Table structure for table `projectservices`
--

CREATE TABLE `projectservices` (
  `ProjectServiceID` int(11) NOT NULL,
  `ProjectID` int(11) NOT NULL,
  `service_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `servicerequests`
--

CREATE TABLE `servicerequests` (
  `RequestID` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `service_id` int(11) NOT NULL,
  `ProjectID` int(11) DEFAULT NULL,
  `RequestTitle` varchar(200) DEFAULT NULL,
  `RequestDescription` longtext DEFAULT NULL,
  `RequestLocation` varchar(255) DEFAULT NULL,
  `RequestDate` datetime DEFAULT current_timestamp(),
  `RequestStatus` varchar(50) DEFAULT 'Pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `service_id` int(11) NOT NULL,
  `service_name` varchar(150) NOT NULL,
  `service_description` varchar(500) DEFAULT NULL,
  `service_category` varchar(100) DEFAULT NULL,
  `service_image_url` varchar(255) DEFAULT NULL,
  `service_status` varchar(20) DEFAULT 'Active',
  `service_created_at` datetime(6) DEFAULT current_timestamp(6),
  `service_updated_at` datetime(6) DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6)
) ;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `u_first_name` varchar(100) NOT NULL,
  `u_last_name` varchar(100) NOT NULL,
  `u_email` varchar(150) NOT NULL,
  `u_phone` varchar(20) DEFAULT NULL,
  `u_password_hash` varchar(255) NOT NULL,
  `u_role` varchar(20) DEFAULT 'customer',
  `u_account_status` varchar(20) DEFAULT 'active',
  `u_created_at` datetime(6) DEFAULT current_timestamp(6),
  `u_updated_at` datetime(6) DEFAULT current_timestamp(6)
) ;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `auth_users`
--
ALTER TABLE `auth_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_auth_users_email` (`email`);

--
-- Indexes for table `boqitems`
--
ALTER TABLE `boqitems`
  ADD PRIMARY KEY (`BOQItemID`),
  ADD KEY `idx_boqitems_project_id` (`ProjectID`);

--
-- Indexes for table `heavyvehiclerequests`
--
ALTER TABLE `heavyvehiclerequests`
  ADD PRIMARY KEY (`VehicleRequestID`),
  ADD KEY `idx_heavy_vehicle_user_id` (`user_id`),
  ADD KEY `idx_heavy_vehicle_project_id` (`ProjectID`);

--
-- Indexes for table `maintenancecosts`
--
ALTER TABLE `maintenancecosts`
  ADD PRIMARY KEY (`MaintenanceCostID`),
  ADD KEY `idx_maintenance_project_id` (`ProjectID`);

--
-- Indexes for table `projectimages`
--
ALTER TABLE `projectimages`
  ADD PRIMARY KEY (`ImageID`),
  ADD KEY `idx_project_images_project_id` (`ProjectID`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`ProjectID`),
  ADD KEY `idx_projects_user_id` (`user_id`);

--
-- Indexes for table `projectservices`
--
ALTER TABLE `projectservices`
  ADD PRIMARY KEY (`ProjectServiceID`),
  ADD KEY `idx_project_services_project_id` (`ProjectID`),
  ADD KEY `idx_project_services_service_id` (`service_id`);

--
-- Indexes for table `servicerequests`
--
ALTER TABLE `servicerequests`
  ADD PRIMARY KEY (`RequestID`),
  ADD KEY `idx_service_requests_user_id` (`user_id`),
  ADD KEY `idx_service_requests_service_id` (`service_id`),
  ADD KEY `idx_service_requests_project_id` (`ProjectID`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`service_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `uq_users_email` (`u_email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `auth_users`
--
ALTER TABLE `auth_users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `boqitems`
--
ALTER TABLE `boqitems`
  MODIFY `BOQItemID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `heavyvehiclerequests`
--
ALTER TABLE `heavyvehiclerequests`
  MODIFY `VehicleRequestID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `maintenancecosts`
--
ALTER TABLE `maintenancecosts`
  MODIFY `MaintenanceCostID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `projectimages`
--
ALTER TABLE `projectimages`
  MODIFY `ImageID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `ProjectID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `projectservices`
--
ALTER TABLE `projectservices`
  MODIFY `ProjectServiceID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `servicerequests`
--
ALTER TABLE `servicerequests`
  MODIFY `RequestID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `service_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `boqitems`
--
ALTER TABLE `boqitems`
  ADD CONSTRAINT `fk_boqitems_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON UPDATE CASCADE;

--
-- Constraints for table `heavyvehiclerequests`
--
ALTER TABLE `heavyvehiclerequests`
  ADD CONSTRAINT `fk_heavy_vehicle_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_heavy_vehicle_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE;

--
-- Constraints for table `maintenancecosts`
--
ALTER TABLE `maintenancecosts`
  ADD CONSTRAINT `fk_maintenance_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON UPDATE CASCADE;

--
-- Constraints for table `projectimages`
--
ALTER TABLE `projectimages`
  ADD CONSTRAINT `fk_project_images_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `projects`
--
ALTER TABLE `projects`
  ADD CONSTRAINT `fk_projects_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE;

--
-- Constraints for table `projectservices`
--
ALTER TABLE `projectservices`
  ADD CONSTRAINT `fk_project_services_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_project_services_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`service_id`) ON UPDATE CASCADE;

--
-- Constraints for table `servicerequests`
--
ALTER TABLE `servicerequests`
  ADD CONSTRAINT `fk_service_requests_project` FOREIGN KEY (`ProjectID`) REFERENCES `projects` (`ProjectID`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_service_requests_service` FOREIGN KEY (`service_id`) REFERENCES `services` (`service_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_service_requests_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
