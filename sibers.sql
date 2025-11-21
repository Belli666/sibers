-- MySQL dump 10.13  Distrib 8.0.40, for Win64 (x86_64)
--
-- Host: localhost    Database: sibers
-- ------------------------------------------------------
-- Server version	8.0.40

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `chat_members`
--

DROP TABLE IF EXISTS `chat_members`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chat_members` (
  `id_chat` int NOT NULL,
  `id_user` int NOT NULL,
  `role` enum('member','admin') DEFAULT 'member',
  `joined_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_chat`),
  CONSTRAINT `chat_members_ibfk_1` FOREIGN KEY (`id_chat`) REFERENCES `chats` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chat_members`
--

LOCK TABLES `chat_members` WRITE;
/*!40000 ALTER TABLE `chat_members` DISABLE KEYS */;
/*!40000 ALTER TABLE `chat_members` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `chats`
--

DROP TABLE IF EXISTS `chats`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chats` (
  `id` int NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chats`
--

LOCK TABLES `chats` WRITE;
/*!40000 ALTER TABLE `chats` DISABLE KEYS */;
INSERT INTO `chats` VALUES (-5,'ff','https://preview.redd.it/floor-796-by-0x00-v0-cz8ogbv38n2d1.jpeg?auto=webp&s=dadf431459d17e7182473a6fc1000cdc82d1d25d'),(-4,'аа','https://preview.redd.it/floor-796-by-0x00-v0-cz8ogbv38n2d1.jpeg?auto=webp&s=dadf431459d17e7182473a6fc1000cdc82d1d25d'),(-3,'dd','https://preview.redd.it/floor-796-by-0x00-v0-cz8ogbv38n2d1.jpeg?auto=webp&s=dadf431459d17e7182473a6fc1000cdc82d1d25d'),(-2,'ff','https://preview.redd.it/floor-796-by-0x00-v0-cz8ogbv38n2d1.jpeg?auto=webp&s=dadf431459d17e7182473a6fc1000cdc82d1d25d'),(-1,'gg','https://preview.redd.it/floor-796-by-0x00-v0-cz8ogbv38n2d1.jpeg?auto=webp&s=dadf431459d17e7182473a6fc1000cdc82d1d25d');
/*!40000 ALTER TABLE `chats` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `chat_id_negative` BEFORE INSERT ON `chats` FOR EACH ROW BEGIN
  IF NEW.id IS NULL THEN
    SET NEW.id = IFNULL((SELECT MIN(id) FROM chats), 0) - 1;
  END IF;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_user1` int NOT NULL,
  `id_user2` int NOT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=44 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
INSERT INTO `messages` VALUES (1,0,2,'hello','2025-11-20 09:35:43'),(2,1,2,'gfgfg','2025-11-20 09:37:00'),(3,2,1,'fdfdfd','2025-11-20 09:53:22'),(4,0,1,'fdsfd','2025-11-20 10:01:54'),(5,0,1,'fdfd','2025-11-20 10:03:02'),(6,3,2,'hello','2025-11-20 10:19:08'),(7,2,3,'hello','2025-11-20 10:21:42'),(8,2,3,'how','2025-11-20 10:21:57'),(9,3,2,'howw','2025-11-20 10:22:05'),(10,3,2,'gg','2025-11-20 10:33:19'),(11,2,3,'ggh','2025-11-20 10:33:34'),(12,3,2,'fdfdfd','2025-11-20 10:43:24'),(13,2,3,'aaaaaaaaaaaaaaa','2025-11-20 10:43:35'),(14,3,2,'ssssssssssssssssssssssssss','2025-11-20 10:43:40'),(15,2,3,'dddddddddddddd','2025-11-20 10:49:18'),(16,3,2,'ffffffffffffffffffffffff','2025-11-20 10:51:25'),(17,2,3,'ggggggggggggggggggggggggggg','2025-11-20 11:00:46'),(18,2,3,'hhhhhhhhhhhhhhhhhhhhhhh','2025-11-20 11:13:32'),(19,2,3,'jjjjjjjjjjjjjjjjjjjjjjjj','2025-11-20 11:23:36'),(20,3,2,'kkkkkkkkkkkkkkkkkkkkkkkkkkk','2025-11-20 11:30:21'),(21,2,3,'lllllllllllllllllllllllllllllllllllllllllllllllllllll','2025-11-20 11:40:54'),(22,2,3,';;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;','2025-11-20 11:46:21'),(23,3,2,'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'','2025-11-20 11:48:52'),(24,3,2,'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'\'','2025-11-20 11:59:29'),(25,3,2,'zzzzzzzzzzzzzzzzzzzzzzz','2025-11-20 12:00:13'),(26,2,3,'ччччччччччччччччччччч','2025-11-20 12:04:57'),(27,3,2,'ссссссссссссссссссссссс','2025-11-20 12:05:21'),(28,2,3,'ммммммммммммммммм','2025-11-20 12:05:33'),(29,3,2,'vvvvvvvvvvvvvvvvvvv','2025-11-20 12:13:11'),(30,2,3,'bbbbbbbbbbbbbbbbbb','2025-11-20 12:13:16'),(31,3,2,'nnnnnnnnnnnnnnnnnnnnn','2025-11-20 12:13:28'),(32,2,3,'qqqqqqqqqqqqqqqqqqq','2025-11-20 12:15:57'),(33,3,2,'wwwwwwwwwwwwwwwwwww','2025-11-20 12:16:02'),(34,2,3,'eeeeeeeeeeeeeeeeeeee','2025-11-20 12:16:36'),(35,3,2,'rrrrrrrrrrrrrrrrrrrrrrrrrrrrrr','2025-11-20 12:16:41'),(36,2,3,'ttttttttttttttttttttttttt','2025-11-20 12:16:47'),(37,3,2,'нннннннннннннннннннннн','2025-11-20 12:21:44'),(38,2,3,'гггггггггггггггггггггггггггг','2025-11-20 12:21:48'),(39,3,2,'шшшшшшшшшшшшшшшшшш','2025-11-20 12:22:00'),(40,2,3,'щщщщщщщщщщщщщщщщщщщщщщщщ','2025-11-20 12:22:06'),(41,2,3,'шшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшшш','2025-11-20 12:22:41'),(42,3,2,'ffdfd','2025-11-21 12:41:44'),(43,2,3,'dddsd','2025-11-21 12:42:12');
/*!40000 ALTER TABLE `messages` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-21 19:32:54
