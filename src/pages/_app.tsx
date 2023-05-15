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
import { ToastContainer } from "react-toastify";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const publicPages = ["/", "/sign-in/[[...index]]", "/sign-up/[[...index]]"];

const MyApp: AppType = ({ Component, pageProps }) => {
  const router = useRouter();
  return (
    <ClerkProvider {...pageProps}>
      <ReactQueryDevtools />
      {publicPages.includes(router.pathname)
        ? (
          <>
            <main>
              <Component {...pageProps} />
            </main>
            <aside>
              <ToastContainer autoClose={4000} />
            </aside>
          </>
        )
        : (
          <>
            <SignedIn>
              <Layout>
                <div>
                  <Component {...pageProps} />
                </div>
              </Layout>
            </SignedIn>
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          </>
        )}
    </ClerkProvider>
  );
};

export default api.withTRPC(MyApp);
