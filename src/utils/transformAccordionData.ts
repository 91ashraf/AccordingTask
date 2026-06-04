import { AccordionData, AccordionItem } from "../types/Accordion";

export const transformAccordionData = (data: AccordionData): AccordionItem[] => {
    const items: AccordionItem[] = [];
    let index = 1;

    while (data[`faq${index}id` as keyof AccordionData]) {
        items.push({
            id: data[`faq${index}id` as keyof AccordionData] as string,
            title: data[`faq${index}title` as keyof AccordionData] as string,
            content: data[`faq${index}content` as keyof AccordionData] as string,
        });
        index++;
    }

    return items;
};