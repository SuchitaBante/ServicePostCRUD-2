export interface Ipost{
    serviceId: string;
    serviceName: string;
    provider: string;
    price: number;
    status: string;
}

export interface Ires<T>{
    msg: string;
    data:Ipost;
}