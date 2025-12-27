import { View, ActivityIndicator, Text } from "react-native";
import { useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useColors } from "@/hooks/use-colors";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
}

/**
 * AuthGuard component that handles authentication state and redirects
 * 
 * @param requireAuth - If true, redirects unauthenticated users to login
 * @param children - Child components to render when auth state is resolved
 */
export function AuthGuard({ children, requireAuth = false }: AuthGuardProps) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const segments = useSegments();
  const colors = useColors();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "login";

    if (requireAuth && !isAuthenticated && !inAuthGroup) {
      // Redirect to login if authentication is required but user is not authenticated
      router.replace("/login");
    } else if (isAuthenticated && inAuthGroup) {
      // Redirect to home if user is authenticated but on login page
      router.replace("/");
    }
  }, [isAuthenticated, loading, segments, requireAuth, router]);

  // Show loading state while checking authentication
  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ color: colors.muted, marginTop: 16, fontSize: 16 }}>
          Carregando...
        </Text>
      </View>
    );
  }

  return <>{children}</>;
}
