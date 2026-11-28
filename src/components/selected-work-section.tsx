import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { selectedWork } from "./selected-work-data";

export function SelectedWorkSection() {
  return (
    <section className="selected-work-section" id="selected-work" aria-labelledby="selected-work-heading">
      <div className="selected-work-inner">
        <header className="selected-work-header">
          <div className="min-w-0">
            <p className="selected-work-eyebrow"><span className="status-dot" />SELECTED WORK</p>
            <h2 id="selected-work-heading">SHOPIFY EXPERIENCES<br />BUILT TO PERFORM.</h2>
          </div>
          <p className="selected-work-intro">A selection of ecommerce experiences, growth systems, and digital products we've built for ambitious brands.</p>
        </header>
        <ul className="selected-work-list">
          {selectedWork.map((project) => (
            <li key={project.id}>
              <Button asChild variant="ghost" className="selected-work-row">
                <Link to="/case-studies/$slug" params={{ slug: project.id }} aria-label={`View case study: ${project.name}`}>
                  <span className={`work-thumbnail work-thumbnail-${project.id}`}><img src={project.image} alt="" width={64} height={64} loading="lazy" decoding="async" /></span>
                  <span className="work-information">
                    <span className="work-client">{project.name}</span>
                    <span className="work-location">{project.location}</span>
                    <span className="work-description">{project.description}</span>
                  </span>
                  <span className="work-service">{project.service}</span>
                  <span className="work-result"><strong>+{project.result}%</strong><span>{project.resultLabel}</span></span>
                  <span className="work-arrow"><ArrowRight aria-hidden="true" /></span>
                </Link>
              </Button>
            </li>
          ))}
        </ul>
        <Button asChild variant="link" className="work-all-link">
          <Link to="/case-studies">VIEW ALL CASE STUDIES <ArrowRight aria-hidden="true" /></Link>
        </Button>
      </div>
    </section>
  );
}