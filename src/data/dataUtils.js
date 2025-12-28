// Initial empty state (sync) to prevent crashes
export let customers = [];
export let orders = [];
export let orderItems = [];
export let orderReturns = [];
export let products = [];

// Async fetch function to load data from public folder
export const fetchAllData = async () => {
    try {
        console.log("Fetching public data...");
        const [c, o, oi, or, p] = await Promise.all([
            fetch('/vajra_customers.json').then(res => res.json()),
            fetch('/vajra_orders.json').then(res => res.json()),
            fetch('/vajra_order_items.json').then(res => res.json()),
            fetch('/vajra_order_returns.json').then(res => res.json()),
            fetch('/vajra_products.json').then(res => res.json())
        ]);

        customers = c;
        orders = o;
        orderItems = oi;
        orderReturns = or;
        products = p;

        return { customers, orders, orderItems, orderReturns, products };
    } catch (error) {
        console.error("Failed to fetch public data:", error);
        return { customers: [], orders: [], orderItems: [], orderReturns: [], products: [] };
    }
};