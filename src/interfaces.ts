import type { ReactNode, SetStateAction } from "react";

export interface inputItem{
name :string;
type: string;
placeholder?: string;
value?:string

}
export interface navigation{
    text:string,
    link:string,
    path:string
}
export interface FormProps {
    logo ?:string;
    title :string;
    description?:string
    inputs :Array<inputItem>;
    submitBTN :string;
    isSignup ?:boolean;
    variant :"login" |"signup"| "add" |"edit"
    navigation?:navigation
    setdata: React.Dispatch<SetStateAction<LoginProps|SignUpProps | ItemAdded>>
}
export interface LoginProps{
    email: string;
    password:string;
}
export interface SignUpProps{

first_name:string;
last_name:string;
user_name:string;
email:string;
password:string;
password_confirmation:string;
profile_image:Blob | null;
}
export interface BTNProps{
BTNcontent :string;
icon :ReactNode
}
export interface SlideBarProps{
    logo: string;
    profile:string;
    user_name:string;
    BTNs:Array<BTNProps>;
    LogOutBTN :string
    logoutIcon :ReactNode
}
export interface Item{
    created_at: string
    id: number
    image_url: string
    updated_at:string 
    name:string
    price:string
}
export type ItemAdded =Omit <Item , "created_at" |"id" | "image_url" | "updated_at"> & {image :Blob}
export type ItemShowed =Omit <Item , |"id">
export interface PopBTN{
content : string;
onClick :()=> void
}

export interface PopUpProps{
    message:string;
    buttons: Array<PopBTN>
}