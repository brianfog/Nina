import { GetQuery, useMute } from "@/hooks/GETMutation";
import { priceRange } from "@/Types/typeLib";

export const searchFilter = async(form: FormData,Page: number,Range:priceRange) => {
    if (!form || !form.values()) return;

    const Title = JSON.stringify(form.get('Title'));
    
    const PageKey = JSON.stringify(Page);
    
    form.append('Page',PageKey);
    
    const PriceKey = Number(form.get('price'));
    
    const Price = JSON.stringify(Math.max(Range.min,Math.min(Range.max,PriceKey)));
    
    form.set('Price',Price);
    
    return () => useMute({Body:form,Route:'/Search',Key:['search',Title,PageKey]});
} 

export const FilterObj = async(Id : string) => {
    return () => GetQuery({Route:`/filterGet?ID=${Id}`,Key:['Filter',`${Id}`]});
}
