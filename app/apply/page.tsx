import type { Metadata } from "next";
import { ApplyForm } from "@/components/ApplyForm";

export const metadata: Metadata = {
  title: "Media Application",
  description: "Apply for media accreditation to cover ETHConf.",
};

export default function ApplyPage() {
  return (
    <main id="content">
      <header className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <h1>Media Application</h1>
          <p className="lede">Apply for media accreditation to cover ETHConf</p>
        </div>
      </header>
      <div className="form-wrap">
        <ApplyForm />
      </div>
    </main>
  );
}
