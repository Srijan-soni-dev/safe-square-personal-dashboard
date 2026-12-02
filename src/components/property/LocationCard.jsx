import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isGoogleMapsUrl } from "@/lib/links";

export default function LocationCard({ property }) {
  const url = isGoogleMapsUrl(property.map_link) ? property.map_link : "";

  return (
    <Card>
      <CardHeader><CardTitle>Map location</CardTitle></CardHeader>
      <CardContent>
        {url ? (
          <Button asChild className="w-full">
            <a href={url} target="_blank" rel="noopener noreferrer"><ExternalLink /> Open Location in Google Maps</a>
          </Button>
        ) : (
          <p className="text-sm text-muted-foreground">No Google Maps link added. Edit the property to add one.</p>
        )}
      </CardContent>
    </Card>
  );
}
