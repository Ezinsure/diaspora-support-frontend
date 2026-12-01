 
import ComingSoon from "@/components/marketing/ComingSoon";
import type { Metadata } from "next";
 
export const metadata: Metadata = {
  title: "Coming soon",
  robots: { index: false, follow: true },
};
 
const ComingSoonPage = () => <ComingSoon />;
 
export default ComingSoonPage;
