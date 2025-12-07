import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Mail, Phone, User, Clock, MessageSquare, Zap, CheckCircle, Upload, Trash2, Edit2, Image, Video, Package, Sun } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

interface QuoteRequest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  service: string;
  message: string | null;
  responded: boolean;
  createdAt: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  createdAt: string;
}

interface SolarContent {
  id: string;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  createdAt: string;
}

export default function AdminPage() {
  const [selectedRequest, setSelectedRequest] = useState<QuoteRequest | null>(null);
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productImage, setProductImage] = useState<File | null>(null);
  const [solarTitle, setSolarTitle] = useState("");
  const [solarDescription, setSolarDescription] = useState("");
  const [solarMedia, setSolarMedia] = useState<File | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingSolarContent, setEditingSolarContent] = useState<SolarContent | null>(null);
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [isSolarDialogOpen, setIsSolarDialogOpen] = useState(false);
  
  const queryClient = useQueryClient();

  const { data: quoteRequests, isLoading: quotesLoading } = useQuery({
    queryKey: ['/api/quote-requests'],
    queryFn: async () => {
      const response = await fetch('/api/quote-requests');
      if (!response.ok) throw new Error('Failed to fetch quote requests');
      const result = await response.json();
      return result.data as QuoteRequest[];
    },
  });

  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: ['/api/products'],
    queryFn: async () => {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const result = await response.json();
      return result.data as Product[];
    },
  });

  const { data: solarContent, isLoading: solarContentLoading } = useQuery({
    queryKey: ['/api/solar-content'],
    queryFn: async () => {
      const response = await fetch('/api/solar-content');
      if (!response.ok) throw new Error('Failed to fetch solar content');
      const result = await response.json();
      return result.data as SolarContent[];
    },
  });

  const updateRespondedMutation = useMutation({
    mutationFn: async ({ id, responded }: { id: string; responded: boolean }) => {
      const response = await fetch(`/api/quote-requests/${id}/responded`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ responded }),
      });
      if (!response.ok) throw new Error('Failed to update responded status');
      return response.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['/api/quote-requests'] }),
  });

  const createProductMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch('/api/products', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to create product');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      resetProductForm();
      setIsProductDialogOpen(false);
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ id, formData }: { id: string; formData: FormData }) => {
      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to update product');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      resetProductForm();
      setIsProductDialogOpen(false);
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete product');
      return response.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['/api/products'] }),
  });

  const createSolarContentMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await fetch('/api/solar-content', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to create solar content');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/solar-content'] });
      resetSolarForm();
      setIsSolarDialogOpen(false);
    },
  });

  const updateSolarContentMutation = useMutation({
    mutationFn: async ({ id, formData }: { id: string; formData: FormData }) => {
      const response = await fetch(`/api/solar-content/${id}`, {
        method: 'PUT',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to update solar content');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/solar-content'] });
      resetSolarForm();
      setIsSolarDialogOpen(false);
    },
  });

  const deleteSolarContentMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/solar-content/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete solar content');
      return response.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['/api/solar-content'] }),
  });

  const resetProductForm = () => {
    setProductName("");
    setProductDescription("");
    setProductImage(null);
    setEditingProduct(null);
  };

  const resetSolarForm = () => {
    setSolarTitle("");
    setSolarDescription("");
    setSolarMedia(null);
    setEditingSolarContent(null);
  };

  const handleProductSubmit = () => {
    const formData = new FormData();
    formData.append("name", productName);
    formData.append("description", productDescription);
    if (productImage) formData.append("image", productImage);

    if (editingProduct) {
      updateProductMutation.mutate({ id: editingProduct.id, formData });
    } else {
      createProductMutation.mutate(formData);
    }
  };

  const handleSolarContentSubmit = () => {
    const formData = new FormData();
    formData.append("title", solarTitle);
    formData.append("description", solarDescription);
    if (solarMedia) formData.append("media", solarMedia);

    if (editingSolarContent) {
      updateSolarContentMutation.mutate({ id: editingSolarContent.id, formData });
    } else {
      createSolarContentMutation.mutate(formData);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductName(product.name);
    setProductDescription(product.description);
    setIsProductDialogOpen(true);
  };

  const handleEditSolarContent = (content: SolarContent) => {
    setEditingSolarContent(content);
    setSolarTitle(content.title);
    setSolarDescription(content.description);
    setIsSolarDialogOpen(true);
  };

  const handleRespondedClick = (request: QuoteRequest) => {
    updateRespondedMutation.mutate({ id: request.id, responded: !request.responded });
    if (selectedRequest?.id === request.id) {
      setSelectedRequest({ ...selectedRequest, responded: !request.responded });
    }
  };

  const getServiceLabel = (service: string) => {
    const labels: Record<string, string> = {
      'solar-panels': 'Solar Panel Installation',
      'water-heating': 'Solar Water Heating',
      'lighting': 'Solar Lighting',
      'consultation': 'General Consultation'
    };
    return labels[service] || service;
  };

  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'solar-panels':
        return <Zap className="text-solar-green w-5 h-5" />;
      case 'water-heating':
        return <div className="w-5 h-5 rounded-full bg-solar-blue"></div>;
      case 'lighting':
        return <div className="w-5 h-5 rounded-full bg-solar-amber"></div>;
      default:
        return <MessageSquare className="text-gray-500 w-5 h-5" />;
    }
  };

  if (quotesLoading || productsLoading || solarContentLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-solar-green mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Panel</h1>
            <p className="text-gray-600">Manage products, content, and customer inquiries</p>
          </div>

          <Tabs defaultValue="quotes" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
              <TabsTrigger value="quotes" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Quote Requests</span>
                <span className="sm:hidden">Quotes</span>
              </TabsTrigger>
              <TabsTrigger value="products" className="flex items-center gap-2">
                <Package className="w-4 h-4" />
                <span>Products</span>
              </TabsTrigger>
              <TabsTrigger value="solar" className="flex items-center gap-2">
                <Sun className="w-4 h-4" />
                <span className="hidden sm:inline">Why Solar</span>
                <span className="sm:hidden">Solar</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="quotes" className="space-y-6">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      Total Requests: {quoteRequests?.length || 0}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {quoteRequests?.filter(req => !req.responded).length || 0} pending responses
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-gray-800">Recent Requests</h2>
                  
                  {!quoteRequests || quoteRequests.length === 0 ? (
                    <Card>
                      <CardContent className="p-6">
                        <div className="text-center text-gray-500">
                          <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                          <p>No quote requests yet</p>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <div className="space-y-4 max-h-[600px] overflow-y-auto">
                      {quoteRequests.map((request) => (
                        <Card
                          key={request.id}
                          className={`cursor-pointer transition-all hover:shadow-md ${
                            selectedRequest?.id === request.id ? 'ring-2 ring-solar-green' : ''
                          }`}
                          onClick={() => setSelectedRequest(request)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <User className="w-4 h-4 text-gray-500" />
                                <span className="font-semibold text-gray-800">
                                  {request.firstName} {request.lastName}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2">
                                {getServiceIcon(request.service)}
                                <span className="text-xs text-gray-500">
                                  {format(new Date(request.createdAt), 'MMM dd, HH:mm')}
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <div className="flex items-center space-x-1">
                                <Mail className="w-3 h-3" />
                                <span>{request.email}</span>
                              </div>
                              {request.phone && (
                                <div className="flex items-center space-x-1">
                                  <Phone className="w-3 h-3" />
                                  <span>{request.phone}</span>
                                </div>
                              )}
                            </div>
                            
                            <div className="flex items-center justify-between mt-3">
                              <p className="text-sm text-solar-green">
                                {getServiceLabel(request.service)}
                              </p>
                              <Button
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRespondedClick(request);
                                }}
                                className={`${
                                  request.responded 
                                    ? 'bg-green-500 hover:bg-green-600' 
                                    : 'bg-red-500 hover:bg-red-600'
                                } text-white transition-colors duration-300`}
                                disabled={updateRespondedMutation.isPending}
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                {request.responded ? 'Responded' : 'Not Responded'}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Request Details</h2>
                  
                  {selectedRequest ? (
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <User className="w-5 h-5 text-solar-green" />
                            <span>{selectedRequest.firstName} {selectedRequest.lastName}</span>
                          </div>
                          <Button
                            onClick={() => handleRespondedClick(selectedRequest)}
                            className={`${
                              selectedRequest.responded 
                                ? 'bg-green-500 hover:bg-green-600' 
                                : 'bg-red-500 hover:bg-red-600'
                            } text-white`}
                            disabled={updateRespondedMutation.isPending}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            {selectedRequest.responded ? 'Responded' : 'Mark as Responded'}
                          </Button>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                          <div className="flex items-center space-x-3">
                            <Mail className="w-4 h-4 text-gray-500" />
                            <div>
                              <p className="text-sm text-gray-500">Email</p>
                              <p className="font-medium">{selectedRequest.email}</p>
                            </div>
                          </div>
                          
                          {selectedRequest.phone && (
                            <div className="flex items-center space-x-3">
                              <Phone className="w-4 h-4 text-gray-500" />
                              <div>
                                <p className="text-sm text-gray-500">Phone</p>
                                <p className="font-medium">{selectedRequest.phone}</p>
                              </div>
                            </div>
                          )}
                          
                          <div className="flex items-center space-x-3">
                            {getServiceIcon(selectedRequest.service)}
                            <div>
                              <p className="text-sm text-gray-500">Service Interest</p>
                              <p className="font-medium">{getServiceLabel(selectedRequest.service)}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <div>
                              <p className="text-sm text-gray-500">Submitted</p>
                              <p className="font-medium">
                                {format(new Date(selectedRequest.createdAt), 'PPpp')}
                              </p>
                            </div>
                          </div>
                          
                          {selectedRequest.message && (
                            <div className="flex space-x-3">
                              <MessageSquare className="w-4 h-4 text-gray-500 mt-1" />
                              <div>
                                <p className="text-sm text-gray-500">Message</p>
                                <p className="font-medium mt-1 p-3 bg-gray-50 rounded-md">
                                  {selectedRequest.message}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card>
                      <CardContent className="p-8">
                        <div className="text-center text-gray-500">
                          <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                          <p>Select a request to view details</p>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="products" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Product Management</h2>
                <Dialog open={isProductDialogOpen} onOpenChange={(open) => {
                  setIsProductDialogOpen(open);
                  if (!open) resetProductForm();
                }}>
                  <DialogTrigger asChild>
                    <Button className="bg-solar-green hover:bg-green-600">
                      <Upload className="w-4 h-4 mr-2" />
                      Add Product
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="productName">Product Name</Label>
                        <Input
                          id="productName"
                          placeholder="Enter product name"
                          value={productName}
                          onChange={(e) => setProductName(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="productDescription">Description</Label>
                        <Textarea
                          id="productDescription"
                          placeholder="Enter product description"
                          value={productDescription}
                          onChange={(e) => setProductDescription(e.target.value)}
                          rows={4}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="productImage">Product Image</Label>
                        <Input
                          id="productImage"
                          type="file"
                          accept="image/*"
                          onChange={(e) => setProductImage(e.target.files?.[0] || null)}
                        />
                        {editingProduct && !productImage && (
                          <p className="text-sm text-gray-500">Current image will be kept if no new image is selected</p>
                        )}
                      </div>
                      <Button 
                        onClick={handleProductSubmit}
                        className="w-full bg-solar-green hover:bg-green-600"
                        disabled={!productName || !productDescription || (!editingProduct && !productImage) || createProductMutation.isPending || updateProductMutation.isPending}
                      >
                        {createProductMutation.isPending || updateProductMutation.isPending ? 'Saving...' : (editingProduct ? 'Update Product' : 'Add Product')}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {!products || products.length === 0 ? (
                <Card>
                  <CardContent className="p-8">
                    <div className="text-center text-gray-500">
                      <Package className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>No products added yet</p>
                      <p className="text-sm mt-2">Click "Add Product" to add your first product</p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                      <div className="aspect-video bg-gray-100">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-800 mb-2">{product.name}</h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditProduct(product)}
                          >
                            <Edit2 className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              if (confirm('Are you sure you want to delete this product?')) {
                                deleteProductMutation.mutate(product.id);
                              }
                            }}
                            disabled={deleteProductMutation.isPending}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="solar" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Why Choose Solar Energy - Content</h2>
                <Dialog open={isSolarDialogOpen} onOpenChange={(open) => {
                  setIsSolarDialogOpen(open);
                  if (!open) resetSolarForm();
                }}>
                  <DialogTrigger asChild>
                    <Button className="bg-solar-green hover:bg-green-600">
                      <Upload className="w-4 h-4 mr-2" />
                      Add Content
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>{editingSolarContent ? 'Edit Content' : 'Add New Content'}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="solarTitle">Title</Label>
                        <Input
                          id="solarTitle"
                          placeholder="Enter title"
                          value={solarTitle}
                          onChange={(e) => setSolarTitle(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="solarDescription">Description</Label>
                        <Textarea
                          id="solarDescription"
                          placeholder="Enter description"
                          value={solarDescription}
                          onChange={(e) => setSolarDescription(e.target.value)}
                          rows={4}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="solarMedia">Photo or Video</Label>
                        <Input
                          id="solarMedia"
                          type="file"
                          accept="image/*,video/*"
                          onChange={(e) => setSolarMedia(e.target.files?.[0] || null)}
                        />
                        <p className="text-xs text-gray-500">Supports images (JPG, PNG, GIF) and videos (MP4, WebM, MOV)</p>
                        {editingSolarContent && !solarMedia && (
                          <p className="text-sm text-gray-500">Current media will be kept if no new file is selected</p>
                        )}
                      </div>
                      <Button 
                        onClick={handleSolarContentSubmit}
                        className="w-full bg-solar-green hover:bg-green-600"
                        disabled={!solarTitle || !solarDescription || (!editingSolarContent && !solarMedia) || createSolarContentMutation.isPending || updateSolarContentMutation.isPending}
                      >
                        {createSolarContentMutation.isPending || updateSolarContentMutation.isPending ? 'Saving...' : (editingSolarContent ? 'Update Content' : 'Add Content')}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {!solarContent || solarContent.length === 0 ? (
                <Card>
                  <CardContent className="p-8">
                    <div className="text-center text-gray-500">
                      <Sun className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>No solar content added yet</p>
                      <p className="text-sm mt-2">Click "Add Content" to add photos or videos about solar energy benefits</p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {solarContent.map((content) => (
                    <Card key={content.id} className="overflow-hidden">
                      <div className="aspect-video bg-gray-100 relative">
                        {content.mediaType === 'video' ? (
                          <>
                            <video
                              src={content.mediaUrl}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <Video className="w-12 h-12 text-white" />
                            </div>
                          </>
                        ) : (
                          <img
                            src={content.mediaUrl}
                            alt={content.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute top-2 right-2">
                          {content.mediaType === 'video' ? (
                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                              <Video className="w-3 h-3 mr-1" />
                              Video
                            </span>
                          ) : (
                            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                              <Image className="w-3 h-3 mr-1" />
                              Image
                            </span>
                          )}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-800 mb-2">{content.title}</h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{content.description}</p>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditSolarContent(content)}
                          >
                            <Edit2 className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              if (confirm('Are you sure you want to delete this content?')) {
                                deleteSolarContentMutation.mutate(content.id);
                              }
                            }}
                            disabled={deleteSolarContentMutation.isPending}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}
