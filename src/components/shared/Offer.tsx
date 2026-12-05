"use client";
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Gift, X } from 'lucide-react';

const Offer: React.FunctionComponent = () => {
    const [isVisible, setIsVisible] = React.useState<boolean>(true);

    React.useEffect(() => {
        // Check if offer was previously closed
        const offerClosed = window.localStorage.getItem('offer-banner-closed');
        if (offerClosed === 'true') {
            setIsVisible(false);
        }
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        // Store in localStorage so it never appears again
        window.localStorage.setItem('offer-banner-closed', 'true');
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className='flex items-center justify-between bg-primary p-3 text-center text-primary-foreground'>
            <div className='flex-1 flex items-center justify-center gap-2'>
                <Gift className="h-5 w-5" />
                <span className="font-medium">
                    🎉 Limited Time: Get 50% OFF on all premium plans - Use code SAVE50
                </span>
            </div>

            <Button
                size="icon"
                variant="ghost"
                className="shrink-0 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={handleClose}
            >
                <X className="h-4 w-4" />
            </Button>
        </div>
    );
};

export default Offer;