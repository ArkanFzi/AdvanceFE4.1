import './App.css'
import { CardSmall } from './components/CardSmall';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/ui/card';
import { Button } from "@/components/ui/button"

// 💡 1. Pastikan komponen Dialog di-import dengan benar
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

// 💡 2. IMPORT JUGA INPUT DAN LABEL YANG KURANG (Sesuaikan jika path kamu berbeda)
// Jika menggunakan standar shadcn biasanya: @/components/ui/input dan @/components/ui/label
// Note: Jika kamu belum membuat FieldGroup/Field dari shadcn, gunakan div polosan dengan flex/grid Tailwind.



// ==========================================
// KOMPONEN DIALOG (Dipisah mandiri di luar App)
// ==========================================
export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4 py-4">
        </form>
        
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}


// ==========================================
// KOMPONEN UTAMA APPLICATION
// ==========================================
function App() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      
      {/* 💡 3. Panggil fungsi DialogDemo di sini */}
      <DialogDemo />

      <hr />
      
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
          {/* Note: Di shadcn card bawaan tidak ada CardAction, pastikan ini sesuai custom-mu */}
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
      
      <hr />
      
      <CardSmall 
        title="dari app" 
        desc="dari app" 
        label="dari app" 
        btnText="dari app"
      />
      
      <hr />
    </div>
  )
}

export default App