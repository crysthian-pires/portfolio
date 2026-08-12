import {
  SiOpenjdk,
  SiPython,
  SiJavascript,
  SiHtml5,
  SiMysql,
  SiMongodb,
  SiApachekafka,
  SiAngular,
  SiCypress,
  SiSelenium,
  SiTypescript,
  SiTailwindcss,
} from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";
import { IconType } from "react-icons";

export const skillIcons: Partial<Record<string, IconType>> = {
  java: SiOpenjdk,
  python: SiPython,
  javascript: SiJavascript,
  html5: SiHtml5,
  mysql: SiMysql,
  mongodb: SiMongodb,
  apachekafka: SiApachekafka,
  angular: SiAngular,
  cypress: SiCypress,
  selenium: SiSelenium,
  typescript: SiTypescript,
  tailwindcss: SiTailwindcss,
  nextjs: RiNextjsFill,
};

export const skillLabels: Record<string, string> = {
  jsf: "JSF",
  amazons3: "Amazon S3",
  microsoftsqlserver: "SQL Server",
};
