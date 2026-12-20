import { ReactNode } from "react";

export type Role=string|null;

export interface AuthValues{
    loading:boolean|false;
    role:Role;
    error:boolean|false;
    authenticated:boolean|false;
    
    
}
export interface AuthChildren{
    children:ReactNode
}