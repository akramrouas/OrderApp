"use client"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SelectGroup,
  } from "@/components/ui/select"
import { Languages } from "@/constants/enums"
import { Category } from "@/generated/prisma"
import { Translations } from "@/types/translations"
import { useParams } from "next/navigation"
function SelectCategory(
    { translation,categoryId,setCategoryId , categories}:{
        translation:Translations,
        setCategoryId: React.Dispatch<React.SetStateAction<string>>,
        categoryId:string,
        categories:Category[]}
    ) {
        const currentItem = categories.find((item) => item.id === categoryId);
        const { locale } = useParams();
  return (
    <>
    <Label htmlFor="categoryId" className="capitalize text-black block mb-3">
      {translation.category}
    </Label>
    <Select
      name="categoryId"
      onValueChange={(value) => {
        setCategoryId(value);
      }}
      defaultValue={categoryId}
    >
      <SelectTrigger
        className={`w-48 h-10 bg-gray-100 border-none mb-4 focus:ring-0 ${
          locale === Languages.ARABIC ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <SelectValue>{currentItem?.name}</SelectValue>
      </SelectTrigger>
      <SelectContent className="bg-transparent border-none z-50 bg-gray-100">
        <SelectGroup className="bg-background text-accent z-50">
          {categories.map((category) => (
            <SelectItem
              key={category.id}
              value={category.id}
              className="hover:!bg-primary hover:!text-white !text-accent !bg-transparent"
            >
              {category.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  </>
    )
}

export default SelectCategory