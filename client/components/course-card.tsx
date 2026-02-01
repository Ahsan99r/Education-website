import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface CourseCardProps {
  id: string;
  title: string;
  category: string;
  description?: string;
  price: number;
  level: string;
  duration?: string;
  thumbnail?: string | null;
  modulesCount?: number;
}

export function CourseCard({
  id,
  title,
  category,
  description,
  price,
  level,
  duration,
  thumbnail,
  modulesCount = 0,
}: CourseCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-md h-full group/card">
      <Link href={`/courses/${id}`} className="block relative aspect-video w-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
        {thumbnail ? (
            // In a real app, use next/image
            <img 
                src={thumbnail} 
                alt={title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
            />
        ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
                <BookOpen className="h-12 w-12" />
            </div>
        )}
        <div className="absolute top-2 right-2">
             <Badge variant="secondary" className="bg-white/90 text-black shadow-sm backdrop-blur-sm">
                {level}
             </Badge>
        </div>
      </Link>
      <CardHeader className="p-4">
        <div className="text-sm text-primary font-medium mb-1">{category}</div>
        <Link href={`/courses/${id}`} className="hover:underline decoration-primary decoration-2 underline-offset-2">
            <CardTitle className="text-lg line-clamp-1">{title}</CardTitle>
        </Link>
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {description}
          </p>
        )}
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-1">
        <div className="flex flex-col gap-2">
            <div className="flex items-center text-sm text-muted-foreground gap-2">
                <BookOpen className="h-4 w-4" />
                <span>{modulesCount} Modules</span>
            </div>
            {duration && (
                <div className="flex items-center text-sm text-muted-foreground gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{duration}</span>
                </div>
            )}
        </div>
      </CardContent>
      <CardFooter className="p-4 border-t flex items-center justify-between mt-auto">
        <div className="font-bold text-lg">
            {price === 0 ? "Free" : `$${price.toFixed(2)}`}
        </div>
        <Button size="sm" asChild>
            <Link href={`/courses/${id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
