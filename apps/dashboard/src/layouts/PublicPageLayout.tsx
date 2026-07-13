import {  ReactNode, FC } from 'react';

import Header from '../components/navigation/features/public/Header';
import Footer from '../components/navigation/features/public/Footer';


interface MainLayoutProps {
 children: ReactNode
}
const MainLayout: FC<MainLayoutProps> = ({children}) => {
  
  
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
            {/* Navigation */}
             <Header />

             <main>
                {children}
             </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default MainLayout;