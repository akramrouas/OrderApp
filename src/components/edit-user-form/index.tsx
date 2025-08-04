"use client"
import { InputTypes, Routes, UserRole } from '@/constants/enums'
import useFormFields from '@/hooks/useFormFieds'
import { Translations } from '@/types/translations'
import Image from 'next/image'
import React, { useActionState, useEffect, useState } from 'react'
import FormFields from '../form-fields/form-Fields'
import { IFormField } from '@/types/app'
import { CameraIcon, Loader } from 'lucide-react'
import Checkbox from '../form-fields/checkbox'
import { ValidationErrors } from '@/validation/auth'
import { updateProfile } from './_actions/profile'
import { toast } from "sonner";
import { Session } from 'next-auth'
import { useSession } from 'next-auth/react'

function EditUserForm({translation,user}:{translation:Translations,user:Session["user"]}) {

  const formData = new FormData();
  Object.entries(user).forEach(([key, value]) => {
    if (value !== null && value !== undefined && key !== "image") {
      formData.append(key, value.toString());
    }
  });
  const initialState : {
    message?:string,
    error?: ValidationErrors,
    status? :number | null,
    formData : FormData | null ,
  } = {
    message : "",
    error : {} ,
    status : null ,
    formData  ,
  }

  const [state, action, pending] = useActionState(updateProfile, initialState);

  const [selectedImage, setSelectedImage] = useState(user.image ?? "");
  const [isAdmin, setIsAdmin] = useState(user.role === UserRole.ADMIN);

  const {getFormFields} = useFormFields({slug:Routes.PROFILE,translation})
  
  const form = getFormFields();

  useEffect(() => {
    if (state.message && state.status && !pending) {
      toast(state.message, {
        style: {
          color: state.status === 200 ? "green" : "red",
        },
      });
    }
  }, [pending, state.message, state.status]);

  useEffect(() => {
    setSelectedImage(user.image as string);
  }, [user.image]);

  const session = useSession();
  return (
    <>
      <h1 className='text-center text-purple-800 font-bold text-4xl italic mb-10 mt-10' > 
        {translation.profile.title}  
      </h1>

      <form action={action} className='flex flex-col md:flex-row gap-10' >
        <div className="group relative w-[200px] h-[200px] overflow-hidden rounded-full mx-auto">
          {selectedImage && (
            <Image
              src={selectedImage}
              alt={user.name}
              width={200}
              height={200}
              className="rounded-full object-cover"
            />
          )}
          <div
            className={`${
              selectedImage
                ? "group-hover:opacity-[1] opacity-0 transition-opacity duration-200"
                : ""
            } absolute top-0 left-0 w-full h-full bg-gray-50/40`}
          >
            <UploadImage setSelectedImage={setSelectedImage} />
          </div>
        </div>
        
        <div className='flex-1' >   
          {form.map((field:IFormField)=>{
            const fieldValue = state?.formData?.get(field.name) ?? formData.get(field.name);
            return (
              <div className='mb-6' key={field.name} >
                <FormFields  
                  {...field} 
                  error={state?.error as ValidationErrors}
                  defaultValue={fieldValue as string}
                  readOnly={field.type === InputTypes.EMAIL}
                />
              </div>
            )
          })}
          
          {session.data?.user.role === UserRole.ADMIN && (
            <>
              <div className="flex items-center gap-2 my-4">
                <Checkbox
                  name="admin"
                  checked={isAdmin}
                  onClick={() => setIsAdmin(!isAdmin)}
                  label={
                    <span className="text-sm font-medium text-gray-800 hover:text-blue-600">
                      Admin
                    </span>
                  }
                />
              </div>
              
              {/* Ajout d'un champ caché pour envoyer le statut admin */}
              <input 
                type="hidden" 
                name="isAdmin" 
                value={isAdmin.toString()} 
              />
            </>
          )}
          
          <button 
            type="submit"  
            className="mb-10 w-full py-2 px-4 rounded-full bg-gradient-to-r from-purple-700 to-violet-800 text-white text-lg font-semibold hover:from-purple-800 hover:to-violet-900 transition duration-200 shadow-lg hover:shadow-xl"
            disabled={pending}
          >
            {pending ? 
              <Loader className='animate-spin mx-auto h-6 w-6' /> : 
              translation.save
            }
          </button>
        </div>
      </form>
    </>
  )
}

export default EditUserForm

const UploadImage = ({
  setSelectedImage,
}: {
  setSelectedImage: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
    }
  };
  
  return (
    <>
      <input
        type="file"
        accept="image/*"
        className="hidden"
        id="image-upload"
        onChange={handleImageChange}
        name="image"
      />
      <label
        htmlFor="image-upload"
        className="border rounded-full w-[200px] h-[200px] element-center cursor-pointer"
      >
        <CameraIcon className="!w-8 !h-8 text-accent" />
      </label>
    </>
  );
};