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
    <section className="relative py-20">
      <div className="absolute inset-0" style={{backgroundColor: 'hsl(40, 25%, 92%, 0.85)'}}></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
    <Card className="group gallery-item bg-neutral shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 cursor-pointer">
      <div className="grid grid-cols-2 relative overflow-hidden">
        {/* Before Image */}
        <div className="relative overflow-hidden gallery-shimmer">
          <Badge className="absolute top-4 left-4 bg-red-500 text-white z-10 transform -translate-x-2 group-hover:translate-x-0 transition-transform duration-300 badge-animate">
            BEFORE
          </Badge>
          <img
            src={project.beforeImageUrl}
            alt={`${project.title} before renovation`}
            className="w-full h-48 object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          />
          {/* Subtle overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
        
        {/* After Image */}
        <div className="relative overflow-hidden gallery-shimmer">
          <Badge className="absolute top-4 left-4 bg-green-500 text-white z-10 transform translate-x-2 group-hover:translate-x-0 transition-transform duration-300 badge-animate">
            AFTER
          </Badge>
          <img
            src={project.afterImageUrl}
            alt={`${project.title} after renovation`}
            className="w-full h-48 object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          />
          {/* Subtle overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-l from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>

        {/* Center divider line that glows on hover */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/50 transform -translate-x-px group-hover:bg-accent group-hover:shadow-accent group-hover:shadow-sm transition-all duration-300"></div>
        
        {/* Floating action button that appears on hover */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100 z-20">
          <Button size="sm" className="!bg-green-600 hover:!bg-green-700 !text-white shadow-xl border-2 border-white font-semibold">
            View Transformation
          </Button>
        </div>

        {/* Corner accent triangles */}
        <div className="absolute top-0 left-0 w-0 h-0 border-r-[30px] border-r-transparent border-t-[30px] border-t-red-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-0 right-0 w-0 h-0 border-l-[30px] border-l-transparent border-t-[30px] border-t-green-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <CardContent className="p-6 bg-white group-hover:bg-gradient-to-r group-hover:from-gray-50 group-hover:to-white transition-all duration-300">
        <div className="transform group-hover:translate-y-[-2px] transition-transform duration-300">
          <h3 className="text-xl font-semibold text-dark-slate mb-2 group-hover:text-primary transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-secondary group-hover:text-gray-600 transition-colors duration-300 line-clamp-2">
            {project.description}
          </p>
          
          {/* Additional info that slides in */}
          <div className="mt-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-primary font-medium">Category: {project.category}</span>
              <span className="text-accent font-semibold">Recently Completed</span>
            </div>
          </div>
        </div>
      </CardContent>
      
      {/* Bottom border that expands on hover */}
      <div className="h-1 bg-gradient-to-r from-red-500 via-accent to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
    </Card>
  );
}
