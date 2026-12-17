import type { Metadata } from "next";
import { ApplyForm } from "@/components/ApplyForm";
import { EVENT_DATE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Apply as media",
  description: "Apply for media accreditation to cover ETHConf.",
};

export default function ApplyPage() {
  return (
    <main id="content">
      <header className="apply-hero">
        <div className="container apply-hero-bar">
          <h1>Apply as media</h1>
          <p>
            {EVENT_DATE} · Javits Center, New York
          </p>
        </div>
      </header>
      <div className="form-wrap">
        <ApplyForm />
      </div>
    </main>
  );
}
