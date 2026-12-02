import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isInstagramUrl } from "@/lib/links";

/** Renders nothing unless the property has a valid Instagram link. */
export default function InstagramCard({ property }) {
  const url = property.instagram_url;
  if (!isInstagramUrl(url)) return null;

  return (
    <Card>
      <CardHeader><CardTitle>Instagram link</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <a href={url} target="_blank" rel="noopener noreferrer" className="block break-all text-sm font-medium text-primary hover:underline">{url}</a>
        <Button asChild variant="outline" className="w-full">
          <a href={url} target="_blank" rel="noopener noreferrer"><Instagram /> Open Instagram</a>
        </Button>
      </CardContent>
    </Card>
  );
}
