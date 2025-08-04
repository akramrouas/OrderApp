"use client";

import Image from "next/image";
import {useEffect} from "react"
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { selectCartItems, removeCartItem, removeItemFromCart, updateCartItemQuantity } from "@/redux/features/cart/cartSlice";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);


    useEffect(()=>{
        localStorage.setItem("cartItems",JSON.stringify(cartItems));
    },[cartItems])

  // Calcul du total
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const basePrice = item.basePrice || 0; // Assurez-vous que basePrice est défini
      const sizePrice = item.size?.price || 0; // Vérifiez que size et size.price existent
      const extrasPrice = (item.extras?.reduce((sum, extra) => sum + (extra.price || 0), 0)) || 0; // Vérifiez que extras est défini et que chaque extra a un prix
      const quantity = item.quantity || 1; // Assurez-vous que quantity est défini
  
      return total + (basePrice + sizePrice + extrasPrice) * quantity;
    }, 0);
  };

  const incrementQuantity = (id: string) => {
    dispatch(updateCartItemQuantity({ id, increment: 1 }));
  };

 
  
  const removeItem = (id: string) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet article ?")) {
      dispatch(removeItemFromCart({id}));
    }
  };

  const decrementQuantity = (id: string) => {
    dispatch(removeCartItem({id}));
  };

  const subtotal = calculateSubtotal();
  const shippingCost = 20; 
  const total = subtotal + shippingCost ;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <ShoppingCart className="h-8 w-8" />
          Mon Panier
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Section Produits */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Articles dans votre panier ({cartItems.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartItems.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingCart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500">Votre panier est vide</p>
                    <Button className="mt-4" onClick={() => window.history.back()}>
                      Continuer mes achats
                    </Button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={`${item.id}-${item.size?.name || "default"}`}
                      className="flex items-center gap-4 p-4 border rounded-lg"
                    >
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="rounded-md object-cover"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>Prix de base: {item.basePrice} MAD</p>
                          {item.size && (
                            <p>
                              Taille: {item.size.name}
                              {item.size.price > 0 && <span className="text-amber-600"> (+{item.size.price} MAD)</span>}
                            </p>
                          )}
                          <p>Quantity : {item.quantity}</p>
                          {item.extras && item.extras.length > 0 && (
                            <div>
                              <p>Extras:</p>
                              <ul className="ml-2">
                                {item.extras.map((extra, index) => (
                                  <li key={index} className="text-xs">
                                    • {extra.name} (+{extra.price} MAD)
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        <p className="font-bold text-lg text-purple-800">
                        {calculateSubtotal()} DH
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => decrementQuantity(item.id)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center font-semibold">{item.quantity || 1}</span>
                        <Button variant="outline" size="icon"
                        onClick={()=>incrementQuantity(item.id)}
                        >
                            
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* Section Résumé de commande */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Résumé de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Sous-total</span>
                    <span>{subtotal.toFixed(2)} MAD</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Livraison</span>
                    <span>{shippingCost.toFixed(2)} MAD</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-purple-800">{total.toFixed(2)} MAD</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="lg:col-span-1">
            {cartItems.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Informations de livraison</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Prénom</Label>
                      <Input id="firstName" placeholder="Ahmed" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nom</Label>
                      <Input id="lastName" placeholder="Benali" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="ahmed.benali@email.com" />
                  </div>

                  <div>
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input id="phone" placeholder="+212 6 12 34 56 78" />
                  </div>

                  <div>
                    <Label htmlFor="address">Adresse</Label>
                    <Input id="address" placeholder="123 Rue Mohammed V" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">Ville</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choisir une ville" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="casablanca">Casablanca</SelectItem>
                          <SelectItem value="rabat">Rabat</SelectItem>
                          <SelectItem value="marrakech">Marrakech</SelectItem>
                          <SelectItem value="fes">Fès</SelectItem>
                          <SelectItem value="tanger">Tanger</SelectItem>
                          <SelectItem value="agadir">Agadir</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Code postal</Label>
                      <Input id="postalCode" placeholder="20000" />
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="paymentMethod">Mode de paiement</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choisir un mode de paiement" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Paiement à la livraison</SelectItem>
                        <SelectItem value="card">Carte bancaire</SelectItem>
                        <SelectItem value="cmi">CMI</SelectItem>
                        <SelectItem value="paypal">PayPal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full bg-purple-800 hover:bg-purple-700" size="lg">
                    Finaliser la commande - {total.toFixed(2)} MAD
                  </Button>

                  <Button variant="outline" className="w-full" onClick={() => window.history.back()}>
                    Continuer mes achats
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
