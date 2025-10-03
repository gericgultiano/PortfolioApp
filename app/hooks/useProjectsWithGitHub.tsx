import React from 'react';
import { useGithubRepos } from '../components/GithubRepos';

// Type definitions
export type Project = {
  id: number;
  title: string;
  description: string;
  image: any;
  technologies: string[];
  githubUrl: string;
  featured?: boolean;
  isLiveRepo?: boolean; // Flag to identify GitHub repos
  stars?: number;
  language?: string | null;
  updatedAt?: string;
};

// Hook to combine static projects with live GitHub repos
export function useProjectsWithGitHub(
  staticProjects: Project[],
  githubUsername: string,
  reposToShow: number = 4
) {
  const { data: githubRepos, loading, error } = useGithubRepos(githubUsername, reposToShow);
  const [allProjects, setAllProjects] = React.useState<Project[]>(staticProjects);
  const [isLoading, setIsLoading] = React.useState(true);
  
  React.useEffect(() => {
    if (!loading) {
      if (githubRepos && !error) {
        // Map GitHub repos to project format
        const repoProjects = githubRepos.map((repo, index) => {
          // Create technologies array from language and topics if available
          const technologies = [];
          if (repo.language) technologies.push(repo.language);
          
          return {
            id: 1000 + index, // Use high IDs to avoid conflicts with static projects
            title: repo.name,
            description: repo.description || `GitHub repository: ${repo.name}`,
            image: require('../../assets/images/react-logo.png'),
            technologies,
            githubUrl: repo.html_url,
            isLiveRepo: true,
            stars: repo.stargazers_count,
            language: repo.language,
            updatedAt: repo.updated_at,
          };
        });
        
        // Combine static projects with GitHub repos
        setAllProjects([...staticProjects, ...repoProjects]);
      }
      setIsLoading(false);
    }
  }, [githubRepos, loading, error, staticProjects]);

  return {
    projects: allProjects,
    isLoading,
    error
  };
}