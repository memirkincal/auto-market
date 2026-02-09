import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type User = {
  email: string;
};

const TOKEN_KEY = "hgv_token";
const USER_KEY = "hgv_user";

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    const userJson = localStorage.getItem(USER_KEY);
    if (token && userJson) {
      try {
        setUser(JSON.parse(userJson));
      } catch {}
    }
  }, []);

  const handleAuthSuccess = (emailValue: string) => {
    const fakeToken = Math.random().toString(36).slice(2);
    localStorage.setItem(TOKEN_KEY, fakeToken);
    const u = { email: emailValue };
    localStorage.setItem(USER_KEY, JSON.stringify(u));
    setUser(u);
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-10">
        {!user ? (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Hesabım</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Giriş Yap</TabsTrigger>
                  <TabsTrigger value="register">Üye Ol</TabsTrigger>
                </TabsList>
                <TabsContent value="login" className="space-y-4 pt-4">
                  <Input
                    type="email"
                    placeholder="E-posta"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="Şifre"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button className="w-full" onClick={() => handleAuthSuccess(email)} disabled={!email || !password}>
                    Giriş Yap
                  </Button>
                </TabsContent>
                <TabsContent value="register" className="space-y-4 pt-4">
                  <Input
                    type="email"
                    placeholder="E-posta"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="Şifre"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button className="w-full" onClick={() => handleAuthSuccess(email)} disabled={!email || !password}>
                    Üye Ol
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ) : (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Hoş geldiniz</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground">{user.email}</div>
              <Button variant="destructive" className="w-full" onClick={handleLogout}>
                Çıkış Yap
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Profile;


