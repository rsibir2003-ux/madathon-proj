'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatePresence, motion } from "framer-motion";

type SpeciesListCardProps = {
    title: string;
    description: string;
    icon: React.ReactNode;
    species: string[];
    emptyMessage: string;
};

export function SpeciesListCard({ title, description, icon, species, emptyMessage }: SpeciesListCardProps) {
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-3">
                    {icon}
                    <div>
                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{description}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                {species.length > 0 ? (
                    <ul className="space-y-2">
                        <AnimatePresence>
                            {species.map((s, i) => (
                                <motion.li
                                    key={s}
                                    layout
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    className="text-sm font-medium p-2 rounded-md bg-secondary flex items-center"
                                >
                                    <span className="w-2 h-2 bg-primary rounded-full mr-3 shrink-0"></span>
                                    {s}
                                </motion.li>
                            ))}
                        </AnimatePresence>
                    </ul>
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                        {emptyMessage}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
