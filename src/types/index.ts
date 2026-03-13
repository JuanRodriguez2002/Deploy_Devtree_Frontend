export type User = {
    handle: string
    name: string
    email: string
    _id: string
    description: string
    image: string
    links: string
}

export type userHandle = Pick<User, 'handle' | 'name' | 'description' | 'image' | 'links'> 

export type RegisterForm = Pick<User, 'handle' | 'name' | 'email' > & {
    password: string
    password_confirmation: string
}

export type LoginForm = Pick<User, 'email'> & {
    password: string
}
    
export type ProfileForm = Pick<User, 'handle' | 'description'>

export type SocialNetworks = {
    id: number
    name: string
    url: string
    enabled: boolean
}

export type DevTreeLink = Pick<SocialNetworks,  'name' | 'url' | 'enabled'>