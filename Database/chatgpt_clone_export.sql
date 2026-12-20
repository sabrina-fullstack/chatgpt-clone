-- MySQL dump 10.13  Distrib 26.7.0, for Win64 (x86_64)
--
-- Host: localhost    Database: chatgpt_clone
-- ------------------------------------------------------
-- Server version	26.7.0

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
-- Current Database: `chatgpt_clone`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `chatgpt_clone` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `chatgpt_clone`;

--
-- Table structure for table `conversations`
--

DROP TABLE IF EXISTS `conversations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `conversations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `conversations`
--

LOCK TABLES `conversations` WRITE;
/*!40000 ALTER TABLE `conversations` DISABLE KEYS */;
INSERT INTO `conversations` VALUES (1,'2026-12-20 15:02:41'),(2,'2026-12-20 16:00:59'),(3,'2026-12-20 16:17:41'),(4,'2026-12-20 17:29:11');
/*!40000 ALTER TABLE `conversations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `conversation_id` int NOT NULL,
  `role` enum('user','assistant') COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `conversation_id` (`conversation_id`),
  CONSTRAINT `messages_ibfk_1` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
INSERT INTO `messages` VALUES (1,1,'user','Raconte-moi une blague de programmeur en une phrase','2026-12-20 15:09:03'),(2,1,'assistant','Un programmeur va faire les courses, sa femme lui dit : « Achète du lait, et s\'ils ont des œufs, prends-en six » ; il revient avec six bouteilles de lait.','2026-12-20 15:09:04'),(3,1,'user','Une autre, mais sur un autre sujet','2026-12-20 15:13:33'),(4,1,'assistant','Combien de programmeurs faut-il pour changer une ampoule ? Aucun, c\'est un problème matériel.','2026-12-20 15:13:33'),(5,2,'user','raconte moi une blague de lapin','2026-12-20 16:00:59'),(6,2,'assistant','En voici une petite pour toi :\n\nC\'est un petit lapin qui entre dans une boulangerie et demande au boulanger :\n— Bonjour monsieur, est-ce que vous avez des carottes ?\nLe boulanger répond :\n— Non, désolé petit lapin, ici c\'est une boulangerie, on vend du pain et des gâteaux, pas des légumes.\n\nLe lendemain, le lapin revient :\n— Bonjour monsieur, est-ce que vous avez des carottes ?\nLe boulanger, un peu agacé, répond :\n— Non, je t\'ai déjà dit hier, on n\'en a pas !\n\nLe surlendemain, le lapin revient encore :\n— Bonjour monsieur, est-ce que vous avez des carottes ?\nLe boulanger, très énervé, hurle :\n— Écoute-moi bien, petit lapin ! Si tu reviens demain demander des carottes, je te prends par les oreilles et je te les cloue au comptoir !\n\nLe lendemain, le lapin revient et demande :\n— Bonjour monsieur... est-ce que vous avez des clous ?\nLe boulanger répond, surpris :\n— Ben non, je n\'ai pas de clous.\nAlors le lapin sourit et dit :\n— Ah... et est-ce que vous avez des carottes ?','2026-12-20 16:01:04'),(7,2,'user','mais quel est le lien entre les clous et les carottes ?','2026-12-20 16:01:48'),(8,2,'assistant','C\'est là que réside toute l\'astuce de la blague ! Il n\'y a pas de lien logique entre les carottes et les clous, **le lien, c\'est la menace du boulanger.**\n\nVoici pourquoi le lapin pose cette question :\n\n1.  **La menace :** Le boulanger a dit au lapin : \"Si tu reviens, je te **cloue** les oreilles au comptoir.\"\n2.  **Le piège :** Le lapin, qui est très malin, veut s\'assurer que le boulanger n\'a pas les outils nécessaires pour mettre sa menace à exécution. \n3.  **La conclusion :** En demandant s\'il a des clous, le lapin vérifie si le boulanger est \"armé\". Comme le boulanger répond \"Non\", le lapin se sent en sécurité pour lui redemander des carottes, tout en sachant très bien qu\'il n\'en aura toujours pas.\n\nC\'est une blague sur le **côté provocateur et un peu têtu du lapin** : il sait que le boulanger n\'a pas de carottes, mais il adore l\'embêter et le mettre au défi !','2026-12-20 16:01:50'),(9,3,'user','Donne-moi 3 conseils pour apprendre React, en liste avec des mots en gras','2026-12-20 16:17:41'),(10,3,'assistant','Voici 3 conseils essentiels pour bien apprendre React :\n\n1.  **Maîtrisez les bases du JavaScript moderne** : Avant de vous lancer dans React, assurez-vous d\'être à l\'aise avec l\'ES6+ (let/const, les fonctions fléchées, la déstructuration, le spread operator et les méthodes de tableau comme .map() ou .filter()). React n\'est que du JavaScript, et une bonne compréhension du langage vous évitera de nombreuses frustrations.\n2.  **Apprenez le fonctionnement du Virtual DOM et des Hooks** : Ne vous contentez pas de copier-coller du code. Prenez le temps de comprendre comment React gère l\'affichage grâce au **Virtual DOM** et comment les **Hooks** principaux (`useState` et `useEffect`) permettent de gérer l\'état et le cycle de vie de vos composants. C\'est le cœur même de la bibliothèque.\n3.  **Pratiquez par des projets concrets** : La théorie ne suffit pas. Lancez-vous dans la création de **petits projets** (une liste de tâches, un compteur, une application météo) plutôt que de simplement suivre des tutoriels vidéo. C\'est en faisant face aux erreurs de console et en structurant vos propres composants que vous progresserez le plus rapidement.','2026-12-20 16:17:42'),(11,4,'user','je voudrais une blague sur les anes','2026-12-20 17:29:11'),(12,4,'assistant','En voici une classique :\n\nC\'est un âne qui discute avec un cheval. L\'âne lui demande :\n— Dis-moi, pourquoi les gens disent toujours que je suis têtu ?\nLe cheval répond :\n— Écoute, je ne sais pas trop, mais si tu veux, on peut en discuter demain.\nEt l\'âne répond :\n— Non, je veux qu\'on en parle **maintenant** !','2026-12-20 17:29:13'),(13,4,'user','et le chaval as til un defaut ?','2026-12-20 17:29:39'),(14,4,'assistant','Si on suit la logique des fables et des contes, le cheval a aussi ses petits défauts ! On dit souvent de lui qu\'il est **orgueilleux** ou **prétentieux**.\n\nVoici une petite blague pour illustrer ça :\n\nC\'est un cheval très fier qui croise un âne dans un pré. Le cheval, en bombant le torse, lui lance avec mépris :\n— Tu vois, mon pauvre, moi, je suis noble, rapide, élégant et je porte des cavaliers célèbres. Toi, tu n\'es qu\'un animal de trait, lent et entêté. Qu\'est-ce que tu fais de tes journées, à part manger de l\'herbe ?\n\nL\'âne le regarde tranquillement et répond :\n— Eh bien, moi, je passe mes journées à réfléchir... et quand je vois à quel point tu es fier de porter un mec sur ton dos qui te donne des coups de talons dans les côtes toute la journée, je me dis que le plus \"âne\" des deux, ce n\'est peut-être pas celui qu\'on croit !','2026-12-20 17:29:40');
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

-- Dump completed on 2026-12-20 20:03:42
