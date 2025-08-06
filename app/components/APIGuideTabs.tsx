/* eslint-disable @typescript-eslint/no-unused-vars */
import { Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "./ui/button";

const codeSnippets = {
  javascript: `import axios from 'axios';

axios.get('${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/ticker?key=f1756ed01efe1776fecda3f04761f4f2d99cb855d5d7130c7b248d2e8f18a369&from=GHS&to=PI&amount=500').then(response => {
  console.log(response.data);
}).catch(error => {
  console.error('Error:', error);
});`,

  typescript: `import axios from 'axios';

const fetchTicker = async () => {
  try {
    const res = await axios.get('${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/ticker?key=f1756ed01efe1776fecda3f04761f4f2d99cb855d5d7130c7b248d2e8f18a369&from=GHS&to=PI&amount=500');
    console.log(res.data);
  } catch (error) {
    console.error('Request failed', error);
  }
};

fetchTicker();`,

  python: `import requests

url = "${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/ticker?key=f1756ed01efe1776fecda3f04761f4f2d99cb855d5d7130c7b248d2e8f18a369&from=GHS&to=PI&amount=500"

response = requests.get(url, headers=headers)
print(response.json())`,

  curl: `curl -X GET "${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/ticker?key=f1756ed01efe1776fecda3f04761f4f2d99cb855d5d7130c7b248d2e8f18a369&from=GHS&to=PI&amount=500" `,

  android: `OkHttpClient client = new OkHttpClient();

Request request = new Request.Builder()
    .url("${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/ticker?key=f1756ed01efe1776fecda3f04761f4f2d99cb855d5d7130c7b248d2e8f18a369&from=GHS&to=PI&amount=500").build();

client.newCall(request).enqueue(new Callback() {
    @Override
    public void onFailure(Call call, IOException e) {
        e.printStackTrace();
    }

    @Override
    public void onResponse(Call call, Response response) throws IOException {
        if (response.isSuccessful()) {
            final String myResponse = response.body().string();
            System.out.println(myResponse);
        }
    }
});`,

  go: `package main

import (
  "fmt"
  "net/http"
  "io/ioutil"
)

func main() {
  client := &http.Client{}
  req, _ := http.NewRequest("GET", "${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/ticker?key=f1756ed01efe1776fecda3f04761f4f2d99cb855d5d7130c7b248d2e8f18a369&from=GHS&to=PI&amount=500", nil)

  res, _ := client.Do(req)
  body, _ := ioutil.ReadAll(res.Body)
  fmt.Println(string(body))
}`,

  php: `<?php

$curl = curl_init();

curl_setopt_array($curl, array(
  CURLOPT_URL => "${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/ticker?key=f1756ed01efe1776fecda3f04761f4f2d99cb855d5d7130c7b248d2e8f18a369&from=GHS&to=PI&amount=500",
  CURLOPT_RETURNTRANSFER => true,
 
));

$response = curl_exec($curl);
curl_close($curl);
echo $response;
?>`
};

export default function APIGuideTabs() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (lang: keyof typeof codeSnippets) => {
    navigator.clipboard.writeText(codeSnippets[lang]);
    setCopied(lang);
    toast.success(`${lang.toUpperCase()} code copied!`);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle className="text-xl">API Integration Guide</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="javascript">
          <TabsList className="w-full overflow-x-auto whitespace-nowrap">
            {Object.keys(codeSnippets).map((lang) => (
              <TabsTrigger key={lang} value={lang} className="capitalize">
                {lang}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(codeSnippets).map(([lang, code]) => (
            <TabsContent key={lang} value={lang} className="relative">
              <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto">
                <code>{code}</code>
              </pre>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 right-2"
                onClick={() => handleCopy(lang as keyof typeof codeSnippets)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </TabsContent>
          ))}
        </Tabs>
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Example Response</h3>
          <p className="text-sm text-muted-foreground mb-2">
            The API returns a JSON object with the following properties:
          </p>
          <pre>
            <code>
              <p>
                {
                  `
                  {
                    "from": "GHS",
                    "to": "PI",
                    "amount": 345,
                    "amountToPi": 59.50461117617332,
                    "Pi-USD": 0.5629,
                    "USD-GHS": 10.3
                  }`
                }
              </p>
            </code>
          </pre>
        </div>
      </CardContent>
    </Card>
  );
}
