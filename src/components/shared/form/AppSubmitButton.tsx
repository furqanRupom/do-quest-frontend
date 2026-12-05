import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import React from 'react';

type AppSubmitButtonProps = {
    isPending : boolean;
    children : React.ReactNode;
    pendingLabel ?: string;
    className ?: string;
    disabled ?: boolean;
}


const AppSubmitButton = ({
    isPending,
    children,
    pendingLabel = "Submitting...",
    className,
    disabled = false,
} : AppSubmitButtonProps
) => {

    const isDisabled = disabled || isPending;

  return (
    <Button 
        type='submit'
        disabled={isDisabled} 
        className={cn("h-11 cursor-pointer px-5 font-semibold", className)}
    >
      {isPending ? (
        <>
            <Loader2 className="animate-spin" aria-hidden="true"/>
            {pendingLabel ? pendingLabel : children}
        </>
      ) : children
      }
    </Button>
  )
}

export default AppSubmitButton
