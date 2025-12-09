import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Lock, Upload, X, Image as ImageIcon, Video, Eye, EyeOff, Home, Loader2, Users, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { supabase, Memory, HeroImage } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";
import { format } from "date-fns";

interface LocalMemory {
  id?: string;
  type: "image" | "video";
  url: string;
  caption: string;
}

interface TeamPost {
  id: string;
  team_name: string;
  contact_name: string;
  contact_phone: string;
  players_needed: number;
  preferred_date: string;
  preferred_time: string;
  message: string;
  created_at: string;
}

export default function AdminPanel() {
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [memories, setMemories] = useState<LocalMemory[]>([]);
  const [newMemory, setNewMemory] = useState<LocalMemory>({
    type: "image",
    url: "",
    caption: ""
  });

  const [heroImages, setHeroImages] = useState<{ id?: string; url: string }[]>([]);
  const [newHeroImageUrl, setNewHeroImageUrl] = useState("");

  const [teamPosts, setTeamPosts] = useState<TeamPost[]>([]);
  const [deletingTeamId, setDeletingTeamId] = useState<string | null>(null);

  const ADMIN_PASSWORD = "ARAT@2025";

  // Fetch all data when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchAllData();
    }
  }, [isAuthenticated]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Fetch hero images
      const { data: heroData } = await supabase
        .from('hero_images')
        .select('*')
        .order('display_order');
      if (heroData) setHeroImages(heroData.map(h => ({ id: h.id, url: h.url })));

      // Fetch memories
      const { data: memoriesData } = await supabase
        .from('memories')
        .select('*')
        .order('created_at', { ascending: false });
      if (memoriesData) setMemories(memoriesData.map(m => ({ id: m.id, type: m.type, url: m.url, caption: m.caption })));

      // Fetch team posts
      const { data: teamData } = await supabase
        .from('team_posts')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      if (teamData) setTeamPosts(teamData);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
    setLoading(false);
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
      setPassword("");
    } else {
      setError("Incorrect password");
      setPassword("");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith("video") ? "video" : "image";
      setNewMemory({ ...newMemory, url, type });
    }
  };

  const handleAddMemory = async () => {
    if (newMemory.url && newMemory.caption) {
      setSaving(true);
      const { data, error } = await supabase
        .from('memories')
        .insert({ type: newMemory.type, url: newMemory.url, caption: newMemory.caption })
        .select()
        .single();
      
      if (data && !error) {
        setMemories([{ id: data.id, type: data.type, url: data.url, caption: data.caption }, ...memories]);
        setNewMemory({ type: "image", url: "", caption: "" });
        toast({ title: "Memory added successfully!" });
      }
      setSaving(false);
    }
  };

  const handleDeleteMemory = async (index: number) => {
    const memory = memories[index];
    if (memory.id) {
      await supabase.from('memories').delete().eq('id', memory.id);
    }
    setMemories(memories.filter((_, i) => i !== index));
    toast({ title: "Memory deleted" });
  };

  const handleAddHeroImage = async () => {
    if (newHeroImageUrl) {
      setSaving(true);
      const { data, error } = await supabase
        .from('hero_images')
        .insert({ url: newHeroImageUrl, display_order: heroImages.length + 1 })
        .select()
        .single();
      
      if (data && !error) {
        setHeroImages([...heroImages, { id: data.id, url: data.url }]);
        setNewHeroImageUrl("");
        toast({ title: "Hero image added!" });
      }
      setSaving(false);
    }
  };

  const handleDeleteHeroImage = async (index: number) => {
    const image = heroImages[index];
    if (image.id) {
      await supabase.from('hero_images').delete().eq('id', image.id);
    }
    setHeroImages(heroImages.filter((_, i) => i !== index));
    toast({ title: "Hero image deleted" });
  };

  const handleDeleteTeamPost = async (postId: string) => {
    setDeletingTeamId(postId);
    const { error } = await supabase
      .from('team_posts')
      .delete()
      .eq('id', postId);
    
    if (!error) {
      setTeamPosts(teamPosts.filter(p => p.id !== postId));
      toast({ title: "Team post deleted" });
    } else {
      toast({ title: "Failed to delete post", variant: "destructive" });
    }
    setDeletingTeamId(null);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="fixed bottom-4 right-4 bg-gray-900 text-white hover:bg-gray-800 shadow-lg z-50"
        >
          <Lock className="h-4 w-4 mr-2" />
          Admin
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        {!isAuthenticated ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Admin Login</DialogTitle>
              <DialogDescription>
                Enter password to access admin panel
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    placeholder="Enter admin password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
              </div>

              <Button onClick={handleLogin} className="w-full">
                Login
              </Button>
            </div>
          </>
        ) : (
          <>
            <DialogHeader>
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="text-2xl">Admin Panel</DialogTitle>
                  <DialogDescription>
                    Manage memories, booking settings, and more
                  </DialogDescription>
                </div>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </DialogHeader>

            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : (
              <Tabs defaultValue="hero" className="py-4">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="hero">
                    <Home className="h-4 w-4 mr-2" />
                    Hero Images
                  </TabsTrigger>
                <TabsTrigger value="memories">
                  <ImageIcon className="h-4 w-4 mr-2" />
                  Memories Gallery
                </TabsTrigger>
                <TabsTrigger value="teams">
                  <Users className="h-4 w-4 mr-2" />
                  Team Posts
                </TabsTrigger>
              </TabsList>

              {/* Hero Images Tab */}
              <TabsContent value="hero" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Manage Hero Carousel Images</CardTitle>
                    <CardDescription>Upload images for the main hero section carousel</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Add New Hero Image */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 space-y-3">
                      <h4 className="font-semibold text-sm">Add New Hero Image</h4>
                      <div>
                        <Label htmlFor="hero-upload">Upload Image</Label>
                        <div className="mt-2">
                          <label
                            htmlFor="hero-upload"
                            className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                          >
                            {newHeroImageUrl ? (
                              <img
                                src={newHeroImageUrl}
                                alt="Preview"
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <div className="text-center">
                                <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                                <p className="text-sm text-gray-600">
                                  Click to upload hero image
                                </p>
                              </div>
                            )}
                          </label>
                          <input
                            id="hero-upload"
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const url = URL.createObjectURL(file);
                                setNewHeroImageUrl(url);
                              }
                            }}
                            className="hidden"
                          />
                        </div>
                      </div>
                      <Button
                        onClick={handleAddHeroImage}
                        disabled={!newHeroImageUrl || saving}
                        className="w-full"
                        size="sm"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Add Hero Image
                      </Button>
                    </div>

                    {/* Current Hero Images */}
                    <div>
                      <h4 className="font-semibold text-sm mb-3">
                        Current Hero Images ({heroImages.length})
                      </h4>
                      {heroImages.length > 0 ? (
                        <div className="grid grid-cols-2 gap-4">
                          {heroImages.map((image, index) => (
                            <div key={index} className="relative group">
                              <div className="aspect-video rounded-lg overflow-hidden border-2 border-gray-200">
                                <img
                                  src={image.url}
                                  alt={`Hero ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="mt-2 flex items-center justify-between">
                                <Badge variant="outline">
                                  Image {index + 1}
                                </Badge>
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => handleDeleteHeroImage(index)}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 text-center py-4">
                          No hero images yet
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Memories Tab */}
              <TabsContent value="memories" className="space-y-6">
                {/* Add New Memory */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Add New Memory</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="file-upload">Upload Image or Video</Label>
                      <div className="mt-2">
                        <label
                          htmlFor="file-upload"
                          className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                        >
                          {newMemory.url ? (
                            <div className="relative w-full h-full">
                              {newMemory.type === "image" ? (
                                <img
                                  src={newMemory.url}
                                  alt="Preview"
                                  className="w-full h-full object-cover rounded-lg"
                                />
                              ) : (
                                <video
                                  src={newMemory.url}
                                  className="w-full h-full object-cover rounded-lg"
                                />
                              )}
                              <Badge className="absolute top-2 right-2">
                                {newMemory.type}
                              </Badge>
                            </div>
                          ) : (
                            <div className="text-center">
                              <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                              <p className="text-sm text-gray-600">
                                Click to upload image or video
                              </p>
                            </div>
                          )}
                        </label>
                        <input
                          id="file-upload"
                          type="file"
                          accept="image/*,video/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="caption">Caption</Label>
                      <Textarea
                        id="caption"
                        value={newMemory.caption}
                        onChange={(e) => setNewMemory({ ...newMemory, caption: e.target.value })}
                        placeholder="Enter caption for this memory"
                        className="mt-1"
                      />
                    </div>

                    <Button
                      onClick={handleAddMemory}
                      disabled={!newMemory.url || !newMemory.caption}
                      className="w-full"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Add Memory
                    </Button>
                  </CardContent>
                </Card>

                {/* Existing Memories */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Current Memories ({memories.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {memories.map((memory, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-video rounded-lg overflow-hidden border-2 border-gray-200">
                            {memory.type === "image" ? (
                              <img
                                src={memory.url}
                                alt={memory.caption}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="relative w-full h-full">
                                <img
                                  src={memory.url}
                                  alt={memory.caption}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                  <Video className="h-8 w-8 text-white" />
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="mt-2 flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <Badge variant="outline" className="mb-1">
                                {memory.type === "image" ? <ImageIcon className="h-3 w-3 mr-1" /> : <Video className="h-3 w-3 mr-1" />}
                                {memory.type}
                              </Badge>
                              <p className="text-sm text-gray-700">{memory.caption}</p>
                            </div>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeleteMemory(index)}
                              className="flex-shrink-0"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Team Posts Tab */}
              <TabsContent value="teams" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Manage Team Posts</CardTitle>
                    <CardDescription>View and delete team finder posts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {teamPosts.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center py-8">No team posts yet</p>
                    ) : (
                      <div className="space-y-4">
                        {teamPosts.map((post) => (
                          <div key={post.id} className="border rounded-lg p-4 space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-semibold text-lg">{post.team_name}</h4>
                                <p className="text-sm text-gray-600 mt-1">
                                  Contact: {post.contact_name} ({post.contact_phone})
                                </p>
                              </div>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="destructive"
                                    size="sm"
                                    disabled={deletingTeamId === post.id}
                                  >
                                    {deletingTeamId === post.id ? (
                                      <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                      <>
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Delete
                                      </>
                                    )}
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete Team Post?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This will permanently delete "{post.team_name}". This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDeleteTeamPost(post.id)}
                                      className="bg-red-600 hover:bg-red-700"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div>
                                <span className="text-gray-500">Date:</span>{" "}
                                <span className="font-medium">
                                  {post.preferred_date ? format(new Date(post.preferred_date), "PPP") : "TBD"}
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-500">Time:</span>{" "}
                                <span className="font-medium">{post.preferred_time || "TBD"}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Players Needed:</span>{" "}
                                <span className="font-medium">{post.players_needed}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">Posted:</span>{" "}
                                <span className="font-medium">
                                  {format(new Date(post.created_at), "PP")}
                                </span>
                              </div>
                            </div>
                            
                            {post.message && (
                              <div className="text-sm">
                                <span className="text-gray-500">Message:</span>
                                <p className="mt-1 text-gray-700">{post.message}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}