import axios from "axios";
import NextAuth, { AuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtSecret } from "~/consts/jwtSecret";
import { loginEndpoint } from "~/consts/loginEndpoint";

// mismo getLang que ya tenés
export const getLang = (lang?: string) => {
  return lang ? lang.split(",")[0].split("-")[0] : "en";
};

function getCookieValue(cookieHeader: string | undefined, key: string) {
  if (!cookieHeader) return undefined;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${key}=([^;]+)`));
  return match?.[1];
}

function getLangFromReferer(referer?: string) {
  // ej: http://localhost:3001/es/login  -> "es"
  const m = referer?.match(/\/(es|en|pr)(?:\/|$)/i);
  return m?.[1]?.toLowerCase();
}

export const authOptions: AuthOptions = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { type: "text" },
        password: { type: "password " },
      },
      async authorize(credentials, req) {
        const url = loginEndpoint;

        // ✅ headers que llegan a NextAuth (desde el browser)
        const acceptLanguage =
          (req?.headers as any)?.["accept-language"] ||
          (req?.headers as any)?.["Accept-Language"];

        const cookieHeader =
          (req?.headers as any)?.cookie ||
          (req?.headers as any)?.Cookie;

        const referer =
          (req?.headers as any)?.referer ||
          (req?.headers as any)?.Referer;

        // ✅ prioridad: /es del referer -> cookie NEXT_LOCALE -> accept-language -> en
        const lang =
          getLangFromReferer(referer) ||
          getCookieValue(cookieHeader, "NEXT_LOCALE") ||
          getLang(acceptLanguage) ||
          "en";

        const login = await axios({
          method: "POST",
          url,
          headers: {
            "Content-Type": "application/json",
            "x-lang": lang, // ✅ lo más confiable
            ...(acceptLanguage ? { "accept-language": acceptLanguage } : {}), // opcional
          },
          data: {
            email: credentials?.email,
            password: credentials?.password,
          },
        });

        if (!login.data) return null;

        return {
          id: login.data.user.id,
          name: login.data.user.name,
          email: credentials?.email,
          access_token: login.data.access_token,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
    signOut: "/login",
  },
  session: { strategy: "jwt" },
  secret: jwtSecret,

  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.access_token = user.access_token;
        token.email = user.email;
        token.userType = user.userType;
      }
      return token;
    },
    async session({ session, token }: any) {
      const { access_token, ...restToken } = token;
      session.user = restToken;
      session.access_token = access_token;
      return session;
    },
    redirect: async ({ url, baseUrl }) => {
      if (url === "/dashboard") return Promise.resolve("/dashboard");
      if (url === "/") return Promise.resolve("/");
      if (url === "/login") return Promise.resolve("/login");
      return Promise.resolve(`${baseUrl}/login`);
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

