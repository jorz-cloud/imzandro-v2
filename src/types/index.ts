
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  demo: string;
  github: string;
}

export interface Skill {
  name: string;
  category: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface HomeDetails{
    
    firstName: string;
    lastName: string;
    role: string[];
    description: string;
    navitem: string[];
}

