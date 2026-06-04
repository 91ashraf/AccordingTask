import { useState, useCallback } from "react";
import { AccordionItem } from "../types/Accordion";

interface UseAccordionProps {
    items: AccordionItem[];
    allowMultiple?: boolean;
    defaultOpenId?: string;
}

interface UseAccordionReturn {
    openIds: Set<string>;
    toggle: (id: string) => void;
    isOpen: (id: string) => boolean;
    openAll: () => void;
    closeAll: () => void;
}

const useAccordion = ({
    items,
    allowMultiple = false,
    defaultOpenId,
}: UseAccordionProps): UseAccordionReturn => {
    const [openIds, setOpenIds] = useState<Set<string>>(
        defaultOpenId ? new Set([defaultOpenId]) : new Set()
    );

    const toggle = useCallback(
        (id: string) => {
            setOpenIds((prev) => {
                const newSet = new Set(prev);
                if (newSet.has(id)) {
                    newSet.delete(id);
                } else {
                    if (!allowMultiple) newSet.clear(); // only one open at a time
                    newSet.add(id);
                }
                return newSet;
            });
        },
        [allowMultiple]
    );

    const isOpen = useCallback(
        (id: string): boolean => openIds.has(id),
        [openIds]
    );

    const openAll = useCallback(() => {
        setOpenIds(new Set(items.map((item) => item.id)));
    }, [items]);

    const closeAll = useCallback(() => {
        setOpenIds(new Set());
    }, []);

    return { openIds, toggle, isOpen, openAll, closeAll };
};

export default useAccordion;