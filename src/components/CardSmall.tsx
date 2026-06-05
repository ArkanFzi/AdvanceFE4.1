import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface CardSmallType {
    title: string;
    label: string;
    desc: string;
    btnUrl?: string;
    btnText: string;
}


export function CardSmall({title, label, desc, btnUrl, btnText}:CardSmallType) {

  return (
    <Card size="sm" className="mx-auto w-full max-w-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {label}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          {desc}
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="destructive" size="lg" className="w-full">
          {btnText}
        </Button>
      </CardFooter>
    </Card>
  )
}
