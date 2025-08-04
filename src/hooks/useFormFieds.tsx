import { Pages, Routes } from "@/constants/enums";
import { IFormField, IFormFieldsVariables } from "@/types/app";
import { Translations } from "@/types/translations";

interface Props extends IFormFieldsVariables{
    translation:Translations;
}

const useFormFields = ({slug,translation}:Props) =>{
    const loginFields = () : IFormField[] => [
        {
            label:translation.auth.login.email.label,
            name:"email",
            type:"email",
            placeholder:translation.auth.login.email.placeholder,
            autoFocus:true,
            
        },
        {
            label:translation.auth.login.password.label,
            name:"password",
            type:"password",
            placeholder:translation.auth.login.email.placeholder,
            
        },

    ]
    const signupField = () : IFormField[] =>[
        {
            label:translation.auth.register.name.label,
            name:"name",
            type:'text',
            placeholder:translation.auth.register.name.placeholder,
            autoFocus:true,

        } ,
        {
            label:translation.auth.register.email.label,
            name:"email",
            type:"email",
            placeholder:translation.auth.register.email.placeholder,
        },
        {
            label:translation.auth.register.password.label,
            name:"password",
            type:"password",
            placeholder:translation.auth.register.password.placeholder,
        },
        {
            label:translation.auth.register.confirmPassword.label,
            name:"confirmPassword",
            type:"password",
            placeholder:translation.auth.register.confirmPassword.placeholder,
        }
    ]

    const profileFields = () : IFormField[] =>[
        {
            label: translation.profile.form.name.label,
            name: "name",
            type: "text",
            placeholder: translation.profile.form.name.placeholder,
            autoFocus: true,
          },
          {
            label: translation.profile.form.email.label,
            name: "email",
            type: "email",
            placeholder: translation.profile.form.email.placeholder,
          },
          {
            label: translation.profile.form.phone.label,
            name: "phone",
            type: "text",
            placeholder: translation.profile.form.phone.placeholder,
          },
          {
            label: translation.profile.form.address.label,
            name: "streetAddress",
            type: "text",
            placeholder: translation.profile.form.address.placeholder,
          },
          {
            label: translation.profile.form.postalCode.label,
            name: "postalCode",
            type: "text",
            placeholder: translation.profile.form.postalCode.placeholder,
          },
          {
            label: translation.profile.form.city.label,
            name: "city",
            type: "text",
            placeholder: translation.profile.form.city.placeholder,
          },
          {
            label: translation.profile.form.country.label,
            name: "country",
            type: "text",
            placeholder: translation.profile.form.country.placeholder,
          },
        ];
    
    const addProductFields = () :IFormField[] => [
        {
            label: translation.admin["menuItems"].form.name.label,
            name: "name",
            type: "text",
            placeholder: translation.admin["menuItems"].form.name.placeholder,
            autoFocus: true,
          },
          {
            label: translation.admin["menuItems"].form.description.label,
            name: "description",
            type: "text",
            placeholder:
              translation.admin["menuItems"].form.description.placeholder,
          },
          {
            label: translation.admin["menuItems"].form.basePrice.label,
            name: "basePrice",
            type: "text",
            placeholder: translation.admin["menuItems"].form.basePrice.placeholder,
          },
    ]
      
      
  
    const getFormFields = () : IFormField[] => {
        switch (slug) {
            case Pages.LOGIN:
                return loginFields();
            case Pages.Register:
                return signupField();
            case Routes.PROFILE :
                return profileFields();
            case `${Routes.ADMIN}/${Pages.MENU_ITEMS}` :
                return addProductFields();
            default :
            return [] ;
           
        }
    }
    return {
        getFormFields ,
    }
}

export default useFormFields;