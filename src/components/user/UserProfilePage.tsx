'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Calendar,
  CreditCard,
  Truck,
  Check,
  Clock,
  XCircle,
  AlertCircle,
  Edit2,
  Save,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { sampleOrders } from '@/lib/data';
import { useAuthStore } from '@/store/useAuthStore';
import { useNavigationStore } from '@/store/useNavigationStore';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const statusConfig: Record<
  string,
  { color: string; icon: React.ReactNode; label: string }
> = {
  delivered: {
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    icon: <Check className="size-3.5" />,
    label: 'Delivered',
  },
  shipped: {
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    icon: <Truck className="size-3.5" />,
    label: 'Shipped',
  },
  processing: {
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    icon: <Clock className="size-3.5" />,
    label: 'Processing',
  },
  pending: {
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
    icon: <Clock className="size-3.5" />,
    label: 'Pending',
  },
  confirmed: {
    color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
    icon: <Check className="size-3.5" />,
    label: 'Confirmed',
  },
  cancelled: {
    color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    icon: <XCircle className="size-3.5" />,
    label: 'Cancelled',
  },
  returned: {
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    icon: <AlertCircle className="size-3.5" />,
    label: 'Returned',
  },
};

function OrderTimeline({ events }: { events: { status: string; description: string; timestamp: string }[] }) {
  return (
    <div className="relative space-y-0">
      {events.map((event, index) => (
        <div key={index} className="flex gap-4 pb-6 last:pb-0">
          {/* Vertical Line + Dot */}
          <div className="relative flex flex-col items-center">
            <div
              className={cn(
                'z-10 flex size-8 items-center justify-center rounded-full border-2',
                index === events.length - 1
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-muted-foreground/30 bg-background text-muted-foreground'
              )}
            >
              {index === events.length - 1 ? (
                <Check className="size-4" />
              ) : (
                <div className="size-2 rounded-full bg-muted-foreground/50" />
              )}
            </div>
            {index < events.length - 1 && (
              <div className="w-px flex-1 bg-border" />
            )}
          </div>

          {/* Content */}
          <div className="-mt-1 flex-1 pb-2">
            <p className="text-sm font-medium">{event.description}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {new Date(event.timestamp).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function OrderDetailView({ order, onBack }: { order: (typeof sampleOrders)[0]; onBack: () => void }) {
  const status = statusConfig[order.status] || statusConfig.pending;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
    >
      <button
        onClick={onBack}
        className="mb-4 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Orders
      </button>

      <div className="space-y-6">
        {/* Order Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{order.orderNumber}</h2>
                <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="size-3.5" />
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <Badge className={cn('gap-1 font-medium', status.color)}>
                {status.icon}
                {status.label}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Order Tracking Timeline */}
        {order.trackingEvents && order.trackingEvents.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Truck className="size-4" />
                Order Tracking
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <OrderTimeline events={order.trackingEvents} />
            </CardContent>
          </Card>
        )}

        {/* Order Items */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg bg-muted/50 p-3"
                >
                  <div className="size-12 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium">
                      {item.productName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold">৳{item.price}</p>
                </div>
              ))}
            </div>
            <Separator className="my-4" />
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>৳{order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{order.shipping === 0 ? 'Free' : `৳${order.shipping}`}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-৳{order.discount.toLocaleString()}</span>
                </div>
              )}
              <Separator className="my-2" />
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-primary">
                  ৳{order.total.toLocaleString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Shipping & Payment Info */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="size-4" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm">
                <p className="font-medium">{order.address.fullName}</p>
                <p className="text-muted-foreground">{order.address.street}</p>
                <p className="text-muted-foreground">
                  {order.address.city}, {order.address.district}
                  {order.address.postalCode && `, ${order.address.postalCode}`}
                </p>
                <p className="text-muted-foreground">{order.address.phone}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CreditCard className="size-4" />
                Payment Info
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Method</span>
                  <span className="font-medium capitalize">
                    {order.paymentMethod === 'cod'
                      ? 'Cash on Delivery'
                      : order.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge
                    variant={
                      order.paymentStatus === 'paid' ? 'default' : 'secondary'
                    }
                    className="text-xs capitalize"
                  >
                    {order.paymentStatus}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

export default function UserProfilePage() {
  const { user, updateProfile } = useAuthStore();
  const { goBack } = useNavigationStore();

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const handleSaveProfile = () => {
    updateProfile({ name: editName, phone: editPhone });
    setIsEditing(false);
    toast.success('Profile updated', { description: 'Your changes have been saved.' });
  };

  const selectedOrder = selectedOrderId
    ? sampleOrders.find((o) => o.id === selectedOrderId)
    : null;

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <User className="mx-auto mb-4 size-12 text-muted-foreground" />
          <p className="text-lg text-muted-foreground">Please login to view your profile</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-background"
    >
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <button
          onClick={goBack}
          className="mb-6 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        <h1 className="mb-6 text-2xl font-bold sm:text-3xl">My Account</h1>

        <AnimatePresence mode="wait">
          {selectedOrder ? (
            <OrderDetailView
              key="order-detail"
              order={selectedOrder}
              onBack={() => setSelectedOrderId(null)}
            />
          ) : (
            <motion.div
              key="profile-tabs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Tabs defaultValue="profile">
                <TabsList>
                  <TabsTrigger value="profile" className="gap-1.5">
                    <User className="size-4" />
                    Profile
                  </TabsTrigger>
                  <TabsTrigger value="orders" className="gap-1.5">
                    <Package className="size-4" />
                    Orders
                  </TabsTrigger>
                </TabsList>

                {/* Profile Tab */}
                <TabsContent value="profile" className="mt-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex flex-col items-start gap-6 sm:flex-row">
                        <Avatar className="size-20">
                          <AvatarImage
                            src={user.avatar}
                            alt={user.name}
                          />
                          <AvatarFallback className="text-xl">
                            {user.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1 space-y-4">
                          <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold">{user.name}</h2>
                            {!isEditing ? (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setEditName(user.name);
                                  setEditPhone(user.phone || '');
                                  setIsEditing(true);
                                }}
                              >
                                <Edit2 className="mr-1.5 size-3.5" />
                                Edit
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                onClick={handleSaveProfile}
                              >
                                <Save className="mr-1.5 size-3.5" />
                                Save
                              </Button>
                            )}
                          </div>

                          {isEditing ? (
                            <div className="grid gap-3 sm:grid-cols-2">
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Name</label>
                                <Input
                                  value={editName}
                                  onChange={(e) => setEditName(e.target.value)}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Phone</label>
                                <Input
                                  value={editPhone}
                                  onChange={(e) => setEditPhone(e.target.value)}
                                />
                              </div>
                            </div>
                          ) : (
                            <div className="grid gap-3 text-sm sm:grid-cols-2">
                              <div className="flex items-center gap-2">
                                <Mail className="size-4 text-muted-foreground" />
                                <span>{user.email}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="size-4 text-muted-foreground" />
                                <span>{user.phone || 'Not set'}</span>
                              </div>
                              {user.address && (
                                <div className="flex items-start gap-2 sm:col-span-2">
                                  <MapPin className="mt-0.5 size-4 flex-shrink-0 text-muted-foreground" />
                                  <span className="text-muted-foreground">
                                    {user.address.street}, {user.address.city},{' '}
                                    {user.address.district}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Orders Tab */}
                <TabsContent value="orders" className="mt-6">
                  {sampleOrders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border bg-card py-12">
                      <Package className="mb-3 size-10 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">No orders found</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {sampleOrders.map((order) => {
                        const status = statusConfig[order.status];
                        return (
                          <Card
                            key={order.id}
                            className="cursor-pointer transition-shadow hover:shadow-md"
                            onClick={() => setSelectedOrderId(order.id)}
                          >
                            <CardContent className="p-4 sm:p-6">
                              <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                  <h3 className="font-semibold">
                                    {order.orderNumber}
                                  </h3>
                                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <Calendar className="size-3" />
                                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                                      year: 'numeric',
                                      month: 'short',
                                      day: 'numeric',
                                    })}
                                  </p>
                                  <p className="mt-1 text-xs text-muted-foreground">
                                    {order.items.length} item
                                    {order.items.length > 1 ? 's' : ''}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <Badge className={cn('gap-1', status.color)}>
                                    {status.icon}
                                    {status.label}
                                  </Badge>
                                  <p className="mt-1 text-sm font-bold">
                                    ৳{order.total.toLocaleString()}
                                  </p>
                                </div>
                              </div>
                              {/* Items Preview */}
                              <div className="mt-3 flex items-center gap-2 overflow-x-auto">
                                {order.items.slice(0, 3).map((item) => (
                                  <div
                                    key={item.id}
                                    className="size-10 flex-shrink-0 overflow-hidden rounded-md border bg-muted"
                                  >
                                    <img
                                      src={item.productImage}
                                      alt={item.productName}
                                      className="size-full object-cover"
                                    />
                                  </div>
                                ))}
                                {order.items.length > 3 && (
                                  <span className="flex size-10 flex-shrink-0 items-center justify-center rounded-md border bg-muted text-xs text-muted-foreground">
                                    +{order.items.length - 3}
                                  </span>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
