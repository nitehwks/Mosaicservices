import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { GalleryProject } from "@shared/schema";

export default function GalleryPage() {
  const { data: projects = [], isLoading } = useQuery<GalleryProject[]>({
    queryKey: ["/api/gallery"],
    queryFn: async () => {
      const response = await fetch("/api/gallery");
      if (!response.ok) {
        throw new Error("Failed to fetch gallery projects");
      }
      const data = await response.json();
      // Sort by category (kitchen first, then bathroom) and then by created_at
      return data.sort((a: GalleryProject, b: GalleryProject) => {
        if (a.category !== b.category) {
          if (a.category === 'kitchen') return -1;
          if (b.category === 'kitchen') return 1;
          return 0;
        }
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      });
    }
  });

  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-stone-100/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-slate mb-4">Project Gallery</h1>
          <p className="text-xl text-secondary max-w-3xl mx-auto mb-4">
            See the transformations we've created for our satisfied clients. Each project showcases our commitment to quality craftsmanship.
          </p>
          <div className="text-center">
            <p className="text-lg font-bold text-orange-500">
              Mosaic Services <span className="text-2xl text-orange-600 font-black">LLC</span>
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Card key={item} className="bg-stone-50 shadow-lg">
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
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: GalleryProject }) {
  const hasBeforeImage = project.beforeImageUrl && project.beforeImageUrl !== '/images/placeholder-before.svg';
  const hasAfterImage = project.afterImageUrl && project.afterImageUrl !== '/images/placeholder-after.svg';
  const hasBothImages = hasBeforeImage && hasAfterImage;

  return (
    <Card className="bg-stone-50 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-stone-200">
      <div className={`grid ${hasBothImages ? (project.title === 'Custom Tile Shower Installation' ? 'grid-cols-3' : 'grid-cols-2') : 'grid-cols-1'} min-h-[300px] gap-2 p-2`}>
        {hasBeforeImage && (
          <div className={`relative overflow-hidden rounded-lg ${project.title === 'Custom Tile Shower Installation' ? 'col-span-1' : ''}`}>
            <img
              src={project.beforeImageUrl}
              alt={`${project.title} - Before`}
              className={`w-full h-full ${(project.title === 'Complete Bathroom Remodel' || project.title === 'Custom Tile Shower Installation') ? 'object-contain bg-gray-100' : 'object-cover'}`}
              onError={(e) => {
                console.log('Before image failed to load:', project.beforeImageUrl);
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute top-2 left-2">
              <Badge variant="secondary" className="bg-red-100 text-red-800 text-xs px-2 py-1">
                Before
              </Badge>
            </div>
          </div>
        )}
        {hasAfterImage && (
          <div className={`relative overflow-hidden rounded-lg ${project.title === 'Custom Tile Shower Installation' ? 'col-span-2' : ''}`}>
            <img
              src={project.afterImageUrl}
              alt={`${project.title} - After`}
              className={`w-full h-full ${(project.title === 'Complete Bathroom Remodel' || project.title === 'Custom Tile Shower Installation') ? 'object-contain bg-gray-100' : 'object-cover'}`}
              onError={(e) => {
                console.log('After image failed to load:', project.afterImageUrl);
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs px-2 py-1">
                After
              </Badge>
            </div>
          </div>
        )}
      </div>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Badge className="bg-primary text-white text-xs px-2 py-1 rounded-full">
            {project.category}
          </Badge>
          {hasBothImages && (
            <Badge variant="outline" className="text-xs px-2 py-1">
              Before & After
            </Badge>
          )}
        </div>
        <h3 className="text-xl font-bold text-dark-slate mb-2">{project.title}</h3>
        <p className="text-gray-800 text-sm leading-relaxed">{project.description}</p>
      </CardContent>
    </Card>
  );
}