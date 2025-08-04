"use client";

import { useState, useEffect } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addCartItem, selectCartItems } from "@/redux/features/cart/cartSlice";
import { ProductSizes } from "@/generated/prisma";
import type { ProductWithRelations } from "@/types/product";

function AddToCart({ product }: { product: ProductWithRelations }) {
  const cart = useAppSelector(selectCartItems);
  const dispatch = useAppDispatch();

  // Trouve l'article existant dans le panier
  const existingCartItem = cart.find((item) => item.id === product.id);

  // Taille et extras par défaut
  const defaultSize =
    existingCartItem?.size?.name ||
    product.sizes[0]?.name ||
    ProductSizes.SMALL;

  const defaultExtras = existingCartItem?.extras?.map((extra) => extra.name) || [];

  const [selectedSize, setSelectedSize] = useState<ProductSizes>(defaultSize);
  const [selectedExtras, setSelectedExtras] = useState<string[]>(defaultExtras);
  const [isNoSauce, setIsNoSauce] = useState(defaultExtras.length === 0);

  // Quand "No Sauce" est coché, on vide les extras
  useEffect(() => {
    if (isNoSauce) {
      setSelectedExtras([]);
    }
  }, [isNoSauce]);

  // Quand des extras sont sélectionnés, "No Sauce" est décoché
  useEffect(() => {
    if (selectedExtras.length > 0) {
      setIsNoSauce(false);
    }
  }, [selectedExtras]);

  // Prix calculés
  const selectedSizeObject = product.sizes.find(
    (size) => size.name === selectedSize
  );
  const selectedSizePrice = selectedSizeObject?.price || 0;

  const selectedExtrasPrice = selectedExtras.reduce((total, extraName) => {
    const extra = product.extras.find((e) => e.name === extraName);
    return total + (extra?.price || 0);
  }, 0);

  const totalPrice =
    (product.basePrice + selectedSizePrice + selectedExtrasPrice) ;


  const handleExtraChange = (extraName: string, checked: boolean) => {
    if (checked) {
      setSelectedExtras((prev) => [...prev, extraName]);
    } else {
      setSelectedExtras((prev) => prev.filter((item) => item !== extraName));
    }
  };

  const handleAddToCart = () => {
    if (!selectedSizeObject) {
      // Afficher une notification d'erreur à l'utilisateur
      alert("Please select a valid size.");
      return;
    }
  
    const selectedExtrasArray = selectedExtras
      .map((extraName) => {
        const extraObject = product.extras.find(
          (prodExtra) => prodExtra.name === extraName
        );
        if (!extraObject) {
          console.error(`Extra ${extraName} not found.`);
          return null;
        }
        return extraObject;
      })
      .filter((extra): extra is Extra => extra !== null);
  
    dispatch(
      addCartItem({
        id: product.id,
        name: product.name,
        size: selectedSizeObject,
        extras: selectedExtrasArray,
        basePrice: product.basePrice, // 
        image: product.image,
      })
    );
  };
  

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center justify-center bg-purple-800 hover:bg-purple-700 text-white rounded-full p-3 transition-colors duration-300 shadow-md"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart size={18} />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] overflow-y-auto max-h-[90vh]">
        <div className="relative w-full h-56 bg-gray-100 rounded-t-lg overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={500}
            height={300}
            className="object-contain w-full h-full"
            priority
          />
          {product.badge && (
            <div className="absolute top-4 right-4 bg-purple-800 text-white text-xs font-bold px-3 py-1 rounded-full">
              {product.badge}
            </div>
          )}
        </div>

        <div className="p-6 space-y-6">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-purple-900">
              {product.name}
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              {product.description}
            </DialogDescription>
            <div className="text-xl font-bold text-amber-600 mt-2">
              {product.basePrice.toFixed(2)} MAD
            </div>
          </DialogHeader>

          {/* Taille */}
          {product.sizes.length > 0 && (
            <div>
              <h3 className="font-medium text-purple-900">Pick your size</h3>
              <RadioGroup
                value={selectedSize}
                onValueChange={(value) =>
                  setSelectedSize(value as ProductSizes)
                }
                className="grid grid-cols-3 gap-2"
              >
                {product.sizes.map((size) => (
                  <div key={size.id} className="flex items-center space-x-2">
                    <RadioGroupItem value={size.name} id={`size-${size.name}`} />
                    <Label htmlFor={`size-${size.name}`} className="cursor-pointer">
                      {size.name}{" "}
                      {size.price > 0 && <span>(+{size.price} MAD)</span>}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {/* Extras */}
          {product.extras.length > 0 && (
            <div>
              <h3 className="font-medium text-purple-900">Any extras?</h3>
              <div className="grid grid-cols-2 gap-2">
                {/* Checkbox No Sauce */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="no-sauce"
                    checked={isNoSauce}
                    onCheckedChange={(checked) => {
                      if (typeof checked === "boolean") setIsNoSauce(checked);
                    }}
                  />
                  <Label htmlFor="no-sauce" className="cursor-pointer">
                    No Sauce
                  </Label>
                </div>

                {/* Extras list */}
                {product.extras.map((extra) => (
                  <div key={extra.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`extra-${extra.id}`}
                      checked={selectedExtras.includes(extra.name)}
                      onCheckedChange={(checked) => {
                        if (typeof checked === "boolean") {
                          handleExtraChange(extra.name, checked);
                        }
                      }}
                    />
                    <Label htmlFor={`extra-${extra.id}`} className="cursor-pointer">
                      {extra.name.charAt(0).toUpperCase() + extra.name.slice(1).toLowerCase()}
                      <span className="text-amber-600 ml-1">(+{extra.price} MAD)</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          
        </div>

        <DialogFooter>
          <Button
            onClick={handleAddToCart}
            className="w-full bg-purple-800 hover:bg-purple-700"
          >
            Add to Cart - {totalPrice.toFixed(2)} MAD
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddToCart;
