
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, Briefcase, Users, Plus, LogOut, User, Settings, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger
} from
  "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate(createPageUrl("Home"));
  };

  const navItems = [
    { name: "Profissionais", url: createPageUrl("Home"), icon: Users },
    { name: "Projetos", url: createPageUrl("Demandas"), icon: Briefcase }];


  const isActive = (url) => location.pathname === url;

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#EAEAEA]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Space Grotesk', sans-serif;
        }
        
        :root {
          --primary: #4F46E5;
          --primary-dark: #4338CA;
          --bg-main: #0D0D0D;
          --bg-card: #141414;
          --bg-hover: #1A1A1A;
          --text-primary: #EAEAEA;
          --text-secondary: #A1A1A1;
          --border: #262626;
        }

        .glow-effect {
          box-shadow: 0 0 20px rgba(79, 70, 229, 0.3);
        }

        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(79, 70, 229, 0.2);
        }

        /* Toast Overrides */
        li[role="status"] {
          background-color: #141414 !important;
          border: 1px solid #262626 !important;
          color: #EAEAEA !important;
        }

        li[role="status"] [data-close] {
          color: #A1A1A1 !important;
        }

        li[role="status"] [data-close]:hover {
          color: #EAEAEA !important;
          background-color: #262626 !important;
        }

        /* Success/Error variants if needed */
        li[role="status"][data-variant="destructive"] {
          background-color: #7f1d1d !important;
          border-color: #991b1b !important;
          color: #fef2f2 !important;
        }
        `}</style>
      <div className="fixed bottom-0 right-0 p-6 z-[100] pointer-events-none">
        {/* Placeholder for where toaster normally appears if handled externally */}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0D0D0D]/80 border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-white font-bold text-lg">OW</span>
              </div>
              <span className="text-xl font-bold hidden sm:block">Open to Work</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) =>
                <Link key={item.name} to={item.url}>
                  <Button
                    variant={isActive(item.url) ? "default" : "ghost"}
                    className={`gap-2 ${isActive(item.url) ?
                      "bg-[#4F46E5] hover:bg-[#4338CA] text-white" :
                      "hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white"}`
                    }>

                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </Button>
                </Link>
              )}
            </nav>

            <div className="flex items-center gap-3">
              {user && user.userType === 'comerciante' ? (
                <Link to={createPageUrl("GerenciarProjeto")}>
                  <Button variant="outline" className="bg-transparent border-[#262626] hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white hover:border-[#4F46E5]/50 gap-2 transition-all">
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">Novo Projeto</span>
                    <span className="sm:hidden">Novo</span>
                  </Button>
                </Link>
              ) : !user && (
                <Link to={createPageUrl("Cadastro")}>
                  <Button variant="outline" className="bg-transparent border-[#262626] hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white hover:border-[#4F46E5]/50 gap-2 transition-all">
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">Cadastrar</span>
                    <span className="sm:hidden">Cadastrar</span>
                  </Button>
                </Link>
              )}

              {user ? (
                <>
                  {user.userType === 'aluno' && (
                    <Link to={createPageUrl("MinhasPropostas")} className="hidden sm:block">
                      <Button variant="outline" className="bg-transparent border-[#262626] hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white hover:border-[#4F46E5]/50 gap-2 transition-all">
                        <FileText className="w-4 h-4" />
                        <span className="hidden lg:inline">Propostas Enviadas</span>
                        <span className="lg:hidden">Propostas</span>
                      </Button>
                    </Link>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-10 w-10 p-0 rounded-full hover:bg-[#1A1A1A] overflow-hidden">
                        <div className="flex items-center justify-center w-full h-full bg-[#262626] text-white font-bold">
                          {user.name?.charAt(0).toUpperCase() || <User className="w-5 h-5" />}
                        </div>
                      </Button>
                    </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-[#141414] border-[#262626] text-[#EAEAEA] z-[100]" align="end">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none text-white">{user.name}</p>
                        <p className="text-xs leading-none text-[#A1A1A1]">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-[#262626]" />
                    {user.userType === 'comerciante' && (
                      <DropdownMenuItem className="focus:bg-[#1A1A1A] focus:text-white cursor-pointer" onClick={() => navigate(createPageUrl("MeusProjetos"))}>
                        <Briefcase className="mr-2 h-4 w-4" />
                        <span>Meus Projetos</span>
                      </DropdownMenuItem>
                    )}
                    {user.userType === 'aluno' && (
                      <DropdownMenuItem className="focus:bg-[#1A1A1A] focus:text-white cursor-pointer" onClick={() => navigate(createPageUrl("MinhasPropostas"))}>
                        <FileText className="mr-2 h-4 w-4" />
                        <span>Propostas enviadas</span>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem className="focus:bg-[#1A1A1A] focus:text-white cursor-pointer" onClick={() => navigate(createPageUrl(user.userType === 'comerciante' ? "EditarPerfilEmpresa" : "EditarPerfilAluno"))}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Meu Perfil</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-[#262626]" />
                    <DropdownMenuItem className="focus:bg-[#1A1A1A] focus:text-white cursor-pointer text-red-500 focus:text-red-500" onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sair</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                </>
              ) : (
                <Link to={createPageUrl("Login")} className="hidden sm:block">
                  <Button variant="ghost" className="hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white">
                    Login
                  </Button>
                </Link>
              )}

              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild className="md:hidden">
                  <Button variant="ghost" size="icon" className="hover:bg-[#1A1A1A]">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-[#141414] border-[#262626]">
                  <div className="flex flex-col gap-4 mt-8">
                    {user && (
                      <div className="flex items-center gap-3 px-4 mb-4">
                        <div className="w-10 h-10 bg-[#262626] rounded-full flex items-center justify-center text-white font-bold">
                          {user.name?.charAt(0).toUpperCase() || <User className="w-5 h-5" />}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium text-white">{user.name}</span>
                          <span className="text-xs text-[#A1A1A1]">{user.email}</span>
                        </div>
                      </div>
                    )}

                    <nav className="flex flex-col gap-2">
                      {navItems.map((item) =>
                        <Link
                          key={item.name}
                          to={item.url}
                          onClick={() => setMobileMenuOpen(false)}>

                          <Button
                            variant={isActive(item.url) ? "default" : "ghost"}
                            className={`w-full justify-start gap-3 ${isActive(item.url) ?
                              "bg-[#4F46E5] hover:bg-[#4338CA] text-white" :
                              "hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white"}`
                            }>

                            <item.icon className="w-5 h-5" />
                            {item.name}
                          </Button>
                        </Link>
                      )}

                      {user ? (
                        <>
                          {user.userType === 'comerciante' && (
                            <Link to={createPageUrl("MeusProjetos")} onClick={() => setMobileMenuOpen(false)}>
                              <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white">
                                <Briefcase className="w-5 h-5" />
                                Meus Projetos
                              </Button>
                            </Link>
                          )}
                          {user.userType === 'aluno' && (
                            <Link to={createPageUrl("MinhasPropostas")} onClick={() => setMobileMenuOpen(false)}>
                              <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white">
                                <FileText className="w-5 h-5" />
                                Propostas enviadas
                              </Button>
                            </Link>
                          )}
                          <Link to={createPageUrl(user.userType === 'comerciante' ? "EditarPerfilEmpresa" : "EditarPerfilAluno")} onClick={() => setMobileMenuOpen(false)}>
                            <Button variant="ghost" className="w-full justify-start gap-3 hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white">
                              <User className="w-5 h-5" />
                              Meu Perfil
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            className="w-full justify-start gap-3 hover:bg-[#1A1A1A] text-red-500 hover:text-red-400"
                            onClick={() => {
                              handleLogout();
                              setMobileMenuOpen(false);
                            }}
                          >
                            <LogOut className="w-5 h-5" />
                            Sair
                          </Button>
                        </>
                      ) : (
                        <Link
                          to={createPageUrl("Login")}
                          onClick={() => setMobileMenuOpen(false)}>
                          <Button
                            variant="ghost"
                            className="w-full justify-start hover:bg-[#1A1A1A] text-[#EAEAEA] hover:text-white">
                            Login
                          </Button>
                        </Link>
                      )}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-180px)]">{children}</main>

      {/* Footer */}
      <footer className="border-t border-[#262626] bg-[#0D0D0D] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">OW</span>
                </div>
                <span className="text-xl font-bold">Open to Work</span>
              </div>
              <p className="text-[#A1A1A1] max-w-md">
                Conectando talentos e oportunidades. A plataforma que une estudantes de tecnologia com empresas e comerciantes.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Navegação</h4>
              <ul className="space-y-2">
                <li>
                  <Link to={createPageUrl("Home")} className="text-[#A1A1A1] hover:text-[#4F46E5] transition-colors">
                    Profissionais
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Demandas")} className="text-[#A1A1A1] hover:text-[#4F46E5] transition-colors">
                    Projetos
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Cadastro")} className="text-[#A1A1A1] hover:text-[#4F46E5] transition-colors">
                    Cadastrar
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Plataforma</h4>
              <ul className="space-y-2">
                <li className="text-[#A1A1A1]">Para Alunos</li>
                <li className="text-[#A1A1A1]">Para Faculdades</li>
                <li className="text-[#A1A1A1]">Para Empresas</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#262626] mt-8 pt-8 text-center text-[#A1A1A1] text-sm">
            <p>&copy; 2025 Open to Work. Conectando talentos e oportunidades.</p>
          </div>
        </div>
      </footer>
    </div>);

}
