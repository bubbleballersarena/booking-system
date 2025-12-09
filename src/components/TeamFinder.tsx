import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Users, Calendar, MessageCircle, Plus, Loader2, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { supabase, TeamPost as DBTeamPost } from "@/lib/supabase";
import { useToast } from "@/components/ui/use-toast";

interface TeamPost {
  id: string;
  name: string;
  date: string;
  time: string;
  playersNeeded: number;
  description: string;
  contact: string;
  contactName: string;
}

export default function TeamFinder() {
  const { toast } = useToast();
  const [posts, setPosts] = useState<TeamPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [newPost, setNewPost] = useState({
    name: "",
    date: "",
    time: "",
    playersNeeded: "",
    description: "",
    contact: "",
    contactName: ""
  });

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Fetch team posts
  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from('team_posts')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      
      if (data && !error) {
        setPosts(data.map(p => ({
          id: p.id,
          name: p.team_name,
          date: p.preferred_date || '',
          time: p.preferred_time || '',
          playersNeeded: p.players_needed,
          description: p.message || '',
          contact: p.contact_phone,
          contactName: p.contact_name
        })));
      }
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const handleCreatePost = async () => {
    if (newPost.name && newPost.date && newPost.time && newPost.playersNeeded && newPost.contact && newPost.contactName) {
      setSubmitting(true);
      
      const { data, error } = await supabase
        .from('team_posts')
        .insert({
          team_name: newPost.name,
          contact_name: newPost.contactName,
          contact_phone: newPost.contact,
          players_needed: parseInt(newPost.playersNeeded),
          preferred_date: newPost.date,
          preferred_time: newPost.time,
          message: newPost.description,
          is_active: true
        })
        .select()
        .single();
      
      if (data && !error) {
        const post: TeamPost = {
          id: data.id,
          name: data.team_name,
          date: data.preferred_date || '',
          time: data.preferred_time || '',
          playersNeeded: data.players_needed,
          description: data.message || '',
          contact: data.contact_phone,
          contactName: data.contact_name
        };
        setPosts([post, ...posts]);
        setNewPost({
          name: "",
          date: "",
          time: "",
          playersNeeded: "",
          description: "",
          contact: "",
          contactName: ""
        });
        setIsDialogOpen(false);
        toast({ title: "Team post created successfully!" });
      } else {
        toast({ title: "Failed to create post", variant: "destructive" });
      }
      setSubmitting(false);
    }
  };

  const handleDeletePost = async (postId: string, contactPhone: string) => {
    setDeletingId(postId);
    const { error } = await supabase
      .from('team_posts')
      .delete()
      .eq('id', postId);
    
    if (!error) {
      setPosts(posts.filter(p => p.id !== postId));
      toast({ title: "Team post deleted" });
    } else {
      toast({ title: "Failed to delete post", variant: "destructive" });
    }
    setDeletingId(null);
  };

  return (
    <section id="team-finder" className="py-20 bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
            Team Finder
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Find teammates, coordinate bookings, and split the cost!
          </p>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg px-8 py-6 rounded-full shadow-xl"
              >
                <Plus className="mr-2 h-5 w-5" />
                Create Team Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl">Create a Team Post</DialogTitle>
                <DialogDescription>
                  Find teammates to join your soapy football adventure
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="team-name">Team Name *</Label>
                  <Input
                    id="team-name"
                    value={newPost.name}
                    onChange={(e) => setNewPost({ ...newPost, name: e.target.value })}
                    placeholder="e.g., Weekend Warriors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="post-date">Date *</Label>
                    <Input
                      id="post-date"
                      type="date"
                      value={newPost.date}
                      onChange={(e) => setNewPost({ ...newPost, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="post-time">Time Slot *</Label>
                    <Input
                      id="post-time"
                      value={newPost.time}
                      onChange={(e) => setNewPost({ ...newPost, time: e.target.value })}
                      placeholder="e.g., 16:00 - 17:00"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="players-needed">Total Players Needed *</Label>
                    <Input
                      id="players-needed"
                      type="number"
                      value={newPost.playersNeeded}
                      onChange={(e) => setNewPost({ ...newPost, playersNeeded: e.target.value })}
                      placeholder="e.g., 10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newPost.description}
                    onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
                    placeholder="Tell others about your team and what you're looking for..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="contactName">Your Name *</Label>
                  <Input
                    id="contactName"
                    value={newPost.contactName}
                    onChange={(e) => setNewPost({ ...newPost, contactName: e.target.value })}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <Label htmlFor="contact">Contact Number *</Label>
                  <Input
                    id="contact"
                    type="tel"
                    value={newPost.contact}
                    onChange={(e) => setNewPost({ ...newPost, contact: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <Button
                  onClick={handleCreatePost}
                  disabled={submitting || !newPost.name || !newPost.date || !newPost.time || !newPost.playersNeeded || !newPost.contact || !newPost.contactName}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {submitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Posting...</> : "Post Team"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No team posts yet. Be the first to create one!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {posts.map((post) => {
              const costPerPerson = Math.round(1500 / post.playersNeeded);

              return (
                <Card key={post.id} className="shadow-xl hover:shadow-2xl transition-shadow border-0 bg-white">
                  <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100">
                    <CardTitle className="text-xl flex items-center justify-between">
                      <span>{post.name}</span>
                      <Badge variant="default" className="bg-purple-600">
                        {post.playersNeeded} players needed
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar className="h-4 w-4 text-purple-600" />
                      <span className="font-semibold">
                        {post.date ? format(new Date(post.date), "PPP") : "Date TBD"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-gray-700">
                      <Users className="h-4 w-4 text-purple-600" />
                      <span>
                        Looking for {post.playersNeeded} players
                      </span>
                    </div>

                    <div className="bg-purple-50 p-3 rounded-lg">
                      <p className="text-sm font-semibold text-purple-900">
                        ₹{costPerPerson} per person
                      </p>
                      <p className="text-xs text-purple-700">
                        (Split ₹1,500 among {post.playersNeeded} players)
                      </p>
                    </div>

                    {post.description && (
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {post.description}
                      </p>
                    )}

                    <p className="text-xs text-gray-500">
                      Contact: {post.contactName}
                    </p>

                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        onClick={() => window.open(`https://wa.me/${post.contact.replace(/\s/g, '')}`, '_blank')}
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Contact Team
                      </Button>
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="icon"
                            className="border-red-300 text-red-600 hover:bg-red-50"
                            disabled={deletingId === post.id}
                          >
                            {deletingId === post.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Team Post?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete this team post. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeletePost(post.id, post.contact)}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}