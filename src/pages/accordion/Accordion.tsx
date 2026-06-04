import React from "react";
import AccordionItem from "./components/AccordionItem";
import useAccordion from "./hooks/useAccordion";
import { AccordionData } from "./types/Accordion";
import "../accordion/styles/accordion.css";
import { transformAccordionData } from "../../utils/transformAccordionData";

interface AccordionProps {
    data: AccordionData;
    defaultOpenId?: string;
}

const Accordion: React.FC<AccordionProps> = ({ data, defaultOpenId }) => {
    const items = transformAccordionData(data);

    const { isOpen, toggle } = useAccordion({
        items,
        allowMultiple: false, // only one open at a time
        defaultOpenId,
    });

    return (
        <div className="accordion-wrapper">
            <h2 className="accordion-heading">{data.heading}</h2>

            {items.map((item: any) => (
                <AccordionItem
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    content={item.content}
                    isOpen={isOpen(item.id)}
                    onToggle={toggle}
                />
            ))}
        </div>
    );
};

export default Accordion;
