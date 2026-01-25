import {
  UbuntuIcon,
  NodeIcon,
  TypeScriptIcon,
  TailwindIcon,
  ReactIcon,
  VueIcon,
  PythonIcon,
  FlutterIcon,
  LaravelIcon,
  MongoDBIcon,
  OpenAIIcon,
  ClickUpIcon,
  PostmanIcon,
  FigmaIcon,
} from "../assets/icons/techIcons";

export const TECH_STACK = {
  frontend: ["React", "Vite", "Tailwind CSS", "TypeScript"],
  backend: ["Node.js", "Express", "MongoDB", "PostgreSQL"],
  tools: ["Git", "Docker", "CI/CD", "AWS"],

  marquee: [
    { label: "React", icon: ReactIcon },
    { label: "Tailwind CSS", icon: TailwindIcon },
    { label: "TypeScript", icon: TypeScriptIcon },
    { label: "Node.js", icon: NodeIcon },
    { label: "MongoDB", icon: MongoDBIcon },
    { label: "Postman", icon: PostmanIcon },
    { label: "OpenAI", icon: OpenAIIcon },
    { label: "ClickUp", icon: ClickUpIcon },
    { label: "Figma", icon: FigmaIcon },
    { label: "Ubuntu", icon: UbuntuIcon },
    { label: "Vue.js", icon: VueIcon },
    { label: "Python", icon: PythonIcon },
    { label: "Flutter", icon: FlutterIcon },
    { label: "Laravel", icon: LaravelIcon },
  ],
};
