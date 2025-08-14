(()=>{

class Customer{
    id:number;
    name:string;
    email:string;
    shippingAddress:string;

    constructor(id:number, name:string,email:string,shippingAddress:string){
        this.id=id;
        this.name=name;
        this.email=email;
        this.shippingAddress=shippingAddress;
    }

    getDetail():string{
        return `Id: ${this.id} | Name: ${this.name} | Email: ${this.email} | ShippingAddress: ${this.shippingAddress}`;
    }

}



abstract class Product{
    id:number;
    name:string;
    price:number;
    stock:number;

    constructor(id:number,name:string,price:number, stock:number){
        this.id=id;
        this.name=name;
        this.price=price;
        this.stock=stock;
    }

    sell(quantity:number):number{
        if(quantity>this.stock){
            console.log(`So luong mua vuot qua so luong hang ton kho, khong the thuc hien giao dich`);
            return this.stock;
        }else{
            console.log(`Thuc hien giao dich thanh cong`);
            return this.stock-=quantity;
        }
    }

    restock(quantity:number):number{
        console.log(`Nhap hang thanh cong`);
        this.stock +=quantity;
        return this.stock;
    }

    abstract getProductInfo():string;
    
    abstract getShippingCost():number;
    
    abstract getCategory(): string;

}



class ElectronicsProduct extends Product{
    warrantyPeriod :number;

    constructor(id:number,name:string,price:number, stock:number, warrantyPeriod :number){
        super(id,name,price,stock);
        this.warrantyPeriod=warrantyPeriod;
    }

    getProductInfo(): string {
        return `Id: ${this.id} | Name: ${this.name} | Price: ${this.price} | Stock: ${this.stock} | WarrantyPeriod: ${this.warrantyPeriod}`;
    }

    getShippingCost(): number {
        return 50000;
    }

    getCategory(): string {
        return `Electronics`;
    }

}



class ClothingProduct extends Product{
    size:string;
    color:string;

    constructor(id:number,name:string,price:number, stock:number,size:string,color:string){
        super(id,name,price,stock);
        this.size=size;
        this.color=color;
    }

    getProductInfo(): string {
        return `Id: ${this.id} | Name: ${this.name} | Price: ${this.price} | Stock: ${this.stock} | Size: ${this.size} | Color: ${this.color}`;
    }

    getShippingCost(): number {
        return 25000;
    }

    getCategory(): string {
        return `Clothing`;
    }

}



class Order{
    orderId:number;
    customer: Customer;
    products: {product: Product, quantity: number}[];
    totalAmount:number;

    constructor(orderId:number,customer: Customer,products: {product: Product, quantity: number}[],totalAmount:number){
        this.orderId=orderId;
        this.customer=customer;
        this.products=products;
        this.totalAmount=totalAmount;
    }

    calculateTotal():number{
        return this.products.reduce((sum, item) => sum + item.product.price * item.quantity,0);
    }

    getDetail():string{
        return `OrderId: ${this.orderId} | Customer: ${this.customer} | Products: ${this.products} | TotalAmount: ${this.totalAmount}`;
    }

}



class Store{
    products: Product[];
    customers: Customer[];
    orders: Order[];

    constructor(products: Product[],customers: Customer[],orders: Order[]){
        this.products=products;
        this.customers=customers;
        this.orders=orders;
    }

    addProduct(product: Product): void{
        this.products.push(product);
    }

    addCustomer(name: string, email: string, address: string): Customer{
        const newCustomer=new Customer(this.customers.length+1,name,email,address);
        this.customers.push(newCustomer);
        return newCustomer;
    }

    createOrder(customerId: number, productQuantities: { productId: number, quantity: number }[]): Order | null{
        const customer= 
    }
}

})();