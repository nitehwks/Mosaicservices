import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Upload, Plus, X, Image, Video } from "lucide-react";

interface ProjectUpload {
  title: string;
  description: string;
  category: string;
  beforeImage: File | null;
  afterImage: File | null;
  video: File | null;
}

export default function AdminPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showUploadForm, setShowUploadForm] = useState(false);
  
  const [newProject, setNewProject] = useState<ProjectUpload>({
    title: "",
    description: "",
    category: "",
    beforeImage: null,
    afterImage: null,
    video: null
  });

  const categories = [
    { value: "repairs", label: "General Repairs" },
    { value: "painting", label: "Painting & Finishing" },
    { value: "flooring", label: "Flooring" },
    { value: "installation", label: "Installation" },
    { value: "remodeling", label: "Remodeling" }
  ];

  // Authentication check
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check - in production, use proper authentication
    if (password === "mosaic2024admin") {
      setIsAuthenticated(true);
      toast({
        title: "Access Granted",
        description: "Welcome to the admin dashboard"
      });
    } else {
      toast({
        title: "Access Denied",
        description: "Invalid password",
        variant: "destructive"
      });
    }
  };

  // File upload handler
  const handleFileChange = (field: keyof ProjectUpload, file: File | null) => {
    setNewProject(prev => ({
      ...prev,
      [field]: file
    }));
  };

  // Project upload mutation
  const uploadMutation = useMutation({
    mutationFn: async (projectData: ProjectUpload) => {
      const formData = new FormData();
      formData.append('title', projectData.title);
      formData.append('description', projectData.description);
      formData.append('category', projectData.category);
      
      if (projectData.beforeImage) {
        formData.append('beforeImage', projectData.beforeImage);
      }
      if (projectData.afterImage) {
        formData.append('afterImage', projectData.afterImage);
      }
      if (projectData.video) {
        formData.append('video', projectData.video);
      }

      const response = await fetch('/api/admin/upload-project', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Project Uploaded",
        description: "Project has been successfully added to the gallery"
      });
      setNewProject({
        title: "",
        description: "",
        category: "",
        beforeImage: null,
        afterImage: null,
        video: null
      });
      setShowUploadForm(false);
      queryClient.invalidateQueries({ queryKey: ['/api/gallery'] });
    },
    onError: (error: any) => {
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to upload project",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newProject.title || !newProject.description || !newProject.category) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    if (!newProject.beforeImage || !newProject.afterImage) {
      toast({
        title: "Images Required",
        description: "Please upload both before and after images",
        variant: "destructive"
      });
      return;
    }

    uploadMutation.mutate(newProject);
  };

  // Login form for non-authenticated users
  if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0" style={{backgroundColor: 'hsl(40, 25%, 92%, 0.85)'}}></div>
        <div className="relative max-w-md w-full space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-2xl font-bold text-gray-900">
                Admin Access
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="mt-1"
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Access Dashboard
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Admin dashboard
  return (
    <div className="relative min-h-screen py-8">
      <div className="absolute inset-0" style={{backgroundColor: 'hsl(40, 25%, 92%, 0.85)'}}></div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <Button 
              onClick={() => setIsAuthenticated(false)}
              variant="outline"
            >
              Logout
            </Button>
          </div>
          <p className="text-gray-600 mt-2">Manage project gallery and uploads</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Upload New Project
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Add a new completed project with before/after photos and optional video.
              </p>
              <Button 
                onClick={() => setShowUploadForm(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Start Upload
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Image className="h-5 w-5 mr-2" />
                Gallery Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                View and manage existing gallery projects and media files.
              </p>
              <Button variant="outline">
                Manage Gallery
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Upload Form Modal */}
        {showUploadForm && (
          <Card className="mb-8">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Upload New Project</CardTitle>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowUploadForm(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="title">Project Title *</Label>
                    <Input
                      id="title"
                      value={newProject.title}
                      onChange={(e) => setNewProject(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g. Kitchen Cabinet Refinishing"
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select value={newProject.category} onValueChange={(value) => setNewProject(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat.value} value={cat.value}>
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Project Description *</Label>
                  <Textarea
                    id="description"
                    value={newProject.description}
                    onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the work completed, materials used, and any special techniques..."
                    rows={3}
                    className="mt-1"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <Label>Before Image *</Label>
                    <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange('beforeImage', e.target.files?.[0] || null)}
                        className="hidden"
                        id="before-upload"
                      />
                      <Label htmlFor="before-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600">
                          {newProject.beforeImage ? newProject.beforeImage.name : "Upload Before Photo"}
                        </span>
                      </Label>
                    </div>
                  </div>

                  <div>
                    <Label>After Image *</Label>
                    <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange('afterImage', e.target.files?.[0] || null)}
                        className="hidden"
                        id="after-upload"
                      />
                      <Label htmlFor="after-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600">
                          {newProject.afterImage ? newProject.afterImage.name : "Upload After Photo"}
                        </span>
                      </Label>
                    </div>
                  </div>

                  <div>
                    <Label>Video (Optional)</Label>
                    <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) => handleFileChange('video', e.target.files?.[0] || null)}
                        className="hidden"
                        id="video-upload"
                      />
                      <Label htmlFor="video-upload" className="cursor-pointer">
                        <Video className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600">
                          {newProject.video ? newProject.video.name : "Upload Video"}
                        </span>
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => setShowUploadForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={uploadMutation.isPending}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {uploadMutation.isPending ? "Uploading..." : "Upload Project"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}