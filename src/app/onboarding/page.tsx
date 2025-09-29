import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Link from 'next/link';
import { Logo } from '@/components/logo';

const roles = [
    { id: 'apprentice', label: 'Apprentice Zero', description: 'Embark on a journey of accelerated learning and skill development.' },
    { id: 'scorer', label: 'Scorer', description: 'Evaluate apprentice submissions and provide crucial feedback.' },
    { id: 'operator', label: 'Program Operator', description: 'Manage the operational aspects of the program.' },
    { id: 'orchestrator', label: 'Program Orchestrator', description: 'Oversee the entire program and drive its success.' },
];

export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="absolute top-8 left-8">
             <Link href="/">
                <Logo />
            </Link>
        </div>
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome to the ZEROS Program!</CardTitle>
          <CardDescription>
            Please confirm your intent to join and select your primary role. This is a voluntary program designed to fast-track your career in tech.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Select Your Role</h3>
                <RadioGroup defaultValue="apprentice" className="space-y-2">
                    {roles.map(role => (
                         <Label key={role.id} htmlFor={role.id} className="flex items-start space-x-4 rounded-md border p-4 hover:bg-accent/50 has-[[data-state=checked]]:border-primary transition-colors">
                            <RadioGroupItem value={role.id} id={role.id} />
                            <div className="grid gap-1.5">
                                <div className="font-bold">{role.label}</div>
                                <p className="text-sm text-muted-foreground">{role.description}</p>
                            </div>
                        </Label>
                    ))}
                </RadioGroup>
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Confirmation</h3>
                 <div className="items-top flex space-x-2">
                    <Checkbox id="terms" />
                    <div className="grid gap-1.5 leading-none">
                        <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                        Voluntary Confirmation
                        </label>
                        <p className="text-sm text-muted-foreground">
                            I acknowledge that my participation in the ZEROS program is entirely voluntary and I have read and understood the program objectives.
                        </p>
                    </div>
                </div>
            </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button asChild>
            <Link href="/login">Complete Onboarding</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
