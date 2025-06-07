import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { GalleryProject } from "@shared/schema";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const { data: projects = [], isLoading } = useQuery<GalleryProject[]>({
    queryKey: ["/api/gallery", activeCategory],
    queryFn: async () => {
      const url = activeCategory === "all" 
        ? "/api/gallery" 
        : `/api/gallery?category=${activeCategory}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch gallery projects");
      }
      return response.json();
    }
  });

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "repairs", label: "Repairs" },
    { id: "painting", label: "Painting" },
    { id: "flooring", label: "Flooring" },
    { id: "installation", label: "Installation" },
    { id: "remodeling", label: "Remodeling" },
  ];

  const getCategoryProjects = (category: string) => {
    if (activeCategory === "all") {
      return projects.filter(project => project.category === category);
    }
    return projects;
  };

  const handleCategoryFilter = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-slate mb-4">Project Gallery</h1>
          <p className="text-xl text-secondary max-w-3xl mx-auto">
            See the transformations we've created for our satisfied clients. Each project showcases our commitment to quality craftsmanship.
          </p>
        </div>

        {/* Gallery Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => handleCategoryFilter(category.id)}
              variant={activeCategory === category.id ? "default" : "outline"}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeCategory === category.id
                  ? "bg-primary text-white hover:bg-blue-700"
                  : "bg-gray-200 text-dark-slate hover:bg-gray-300"
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-16">
            {[1, 2, 3].map((section) => (
              <div key={section}>
                <Skeleton className="h-10 w-64 mx-auto mb-8" />
                <div className="grid md:grid-cols-2 gap-8">
                  {[1, 2].map((item) => (
                    <Card key={item} className="bg-neutral shadow-lg">
                      <div className="grid grid-cols-2">
                        <Skeleton className="h-48 rounded-l-lg" />
                        <Skeleton className="h-48 rounded-r-lg" />
                      </div>
                      <CardContent className="p-6">
                        <Skeleton className="h-6 w-3/4 mb-2" />
                        <Skeleton className="h-4 w-full" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {activeCategory === "all" ? (
              <>
                {/* Repair Projects */}
                {getCategoryProjects("repairs").length > 0 && (
                  <div className="mb-16">
                    <h2 className="text-3xl font-bold text-dark-slate mb-8 text-center">
                      Repair & Maintenance Work
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      {getCategoryProjects("repairs").map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Painting Projects */}
                {getCategoryProjects("painting").length > 0 && (
                  <div className="mb-16">
                    <h2 className="text-3xl font-bold text-dark-slate mb-8 text-center">
                      Painting Projects
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      {getCategoryProjects("painting").map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Flooring Projects */}
                {getCategoryProjects("flooring").length > 0 && (
                  <div className="mb-16">
                    <h2 className="text-3xl font-bold text-dark-slate mb-8 text-center">
                      Flooring Installation
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      {getCategoryProjects("flooring").map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Installation Projects */}
                {getCategoryProjects("installation").length > 0 && (
                  <div className="mb-16">
                    <h2 className="text-3xl font-bold text-dark-slate mb-8 text-center">
                      Installation Services
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      {getCategoryProjects("installation").map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Remodeling Projects */}
                {getCategoryProjects("remodeling").length > 0 && (
                  <div className="mb-16">
                    <h2 className="text-3xl font-bold text-dark-slate mb-8 text-center">
                      Remodeling Projects
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                      {getCategoryProjects("remodeling").map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}

            {/* Contact Section */}
            <div className="mt-16 bg-gray-50 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-semibold text-dark-slate mb-4">Want to see more projects?</h3>
              <p className="text-secondary mb-6">
                We're constantly completing new projects and would love to show you more of our work.
              </p>
              <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                <Link href="/contact">Contact Us for More Examples</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: GalleryProject }) {
  return (
    <Card className="gallery-item bg-neutral shadow-lg overflow-hidden">
      <div className="grid grid-cols-2">
        <div className="relative">
          <Badge className="absolute top-4 left-4 bg-red-500 text-white z-10">
            BEFORE
          </Badge>
          <img
            src={project.beforeImageUrl}
            alt={`${project.title} before renovation`}
            className="w-full h-48 object-cover"
          />
        </div>
        <div className="relative">
          <Badge className="absolute top-4 left-4 bg-green-500 text-white z-10">
            AFTER
          </Badge>
          <img
            src={project.afterImageUrl}
            alt={`${project.title} after renovation`}
            className="w-full h-48 object-cover"
          />
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-dark-slate mb-2">{project.title}</h3>
        <p className="text-secondary">{project.description}</p>
      </CardContent>
    </Card>
  );
}
