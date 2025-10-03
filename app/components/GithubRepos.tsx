import React from "react";
import { ActivityIndicator, FlatList, Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Simple typed shape for the parts we use
type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
};

export function useGithubRepos(username: string, perPage = 10) {
  const [data, setData] = React.useState<Repo[] | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let isMounted = true;
    async function fetchRepos() {
      setLoading(true);
      setError(null);
      try {
        const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${perPage}&sort=updated`;
        console.log('Fetching from URL:', url);
        
        const res = await fetch(url);
        console.log('Response status:', res.status);
        
        if (!res.ok) {
          const errorText = await res.text();
          console.log('Error response:', errorText);
          
          if (res.status === 404) throw new Error(`GitHub user "${username}" not found`);
          if (res.status === 403) throw new Error("Rate limit exceeded - try again later");
          throw new Error(`GitHub API error: ${res.status} - ${errorText}`);
        }
        
        const json = (await res.json()) as Repo[];
        console.log('Fetched repos:', json.length);
        
        if (isMounted) setData(json);
      } catch (err: any) {
        console.error('GitHub fetch error:', err);
        if (isMounted) setError(err.message || "Unknown error");
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchRepos();
    return () => { isMounted = false; };
  }, [username, perPage]);

  const refetch = React.useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return { data, loading, error, refetch };
}

export default function GithubRepos({ username = "gericgultiano" }: { username?: string }) {
  const { data, loading, error, refetch } = useGithubRepos(username, 6);
  
  // Debug logging
  React.useEffect(() => {
    console.log('GithubRepos - Username:', username);
    console.log('GithubRepos - Data:', data);
    console.log('GithubRepos - Loading:', loading);
    console.log('GithubRepos - Error:', error);
  }, [username, data, loading, error]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0892D0" />
        <Text style={styles.loadingText}>Loading repositories...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={refetch}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No public repositories found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => Linking.openURL(item.html_url)}
          style={styles.repoCard}
        >
          <View style={styles.repoHeader}>
            <Text style={styles.repoName}>{item.name}</Text>
            <View style={styles.starContainer}>
              <Text style={styles.starText}>★ {item.stargazers_count}</Text>
            </View>
          </View>
          
          {item.description ? (
            <Text style={styles.repoDescription} numberOfLines={2}>
              {item.description}
            </Text>
          ) : null}
          
          <View style={styles.repoFooter}>
            <Text style={styles.languageText}>
              {item.language || "Text"}
            </Text>
            <Text style={styles.updatedText}>
              Updated {new Date(item.updated_at).toLocaleDateString()}
            </Text>
          </View>
        </TouchableOpacity>
      )}
      showsVerticalScrollIndicator={false}
      scrollEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#4A5568",
    fontFamily: "Inter_400Regular",
  },
  errorContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  errorText: {
    fontSize: 14,
    color: "#E53E3E",
    textAlign: "center",
    marginBottom: 12,
    fontFamily: "Inter_400Regular",
  },
  retryButton: {
    backgroundColor: "#0892D0",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    fontFamily: "Inter_400Regular",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: "#4A5568",
    fontFamily: "Inter_400Regular",
  },
  repoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  repoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  repoName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D3748",
    flex: 1,
    fontFamily: "Inter_700Bold",
  },
  starContainer: {
    backgroundColor: "#FFF5B7",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginLeft: 8,
  },
  starText: {
    fontSize: 12,
    color: "#B7791F",
    fontFamily: "Inter_400Regular",
  },
  repoDescription: {
    fontSize: 14,
    color: "#4A5568",
    lineHeight: 20,
    marginBottom: 12,
    fontFamily: "Inter_400Regular",
  },
  repoFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  languageText: {
    fontSize: 12,
    color: "#0892D0",
    fontWeight: "600",
    fontFamily: "Inter_400Regular",
  },
  updatedText: {
    fontSize: 12,
    color: "#718096",
    fontFamily: "Inter_400Regular",
  },
});