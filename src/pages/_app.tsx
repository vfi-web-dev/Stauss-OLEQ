import { type AppType } from "next/app";
import { useRouter } from "next/router";
import {
  ClerkProvider,
  RedirectToSignIn,
  SignedIn,
  SignedOut,
} from "@clerk/nextjs";
import { api } from "../utils/api";

import "../styles/globals.css";
import "react-toastify/dist/ReactToastify.css";
import Layout from "@/components/Layout/Layout";

const publicPages = ["/", "/sign-in/[[...index]]", "/sign-up/[[...index]]"];

const MyApp: AppType = ({ Component, pageProps }) => {
  const router = useRouter();
  return (
    <ClerkProvider {...pageProps}>
      {publicPages.includes(router.pathname) ? (
        <Layout>
          <Component {...pageProps} />
        </Layout>
      ) : (
        <Layout>
          <SignedIn>
            <div>
              <Component {...pageProps} />
            </div>
          </SignedIn>
          <SignedOut>
            <RedirectToSignIn />
          </SignedOut>
        </Layout>
      )}
    </ClerkProvider>
  );
};

export default api.withTRPC(MyApp);
