import { Container } from "@/components/ui/Container";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center py-20 bg-background text-foreground">
      <Container className="text-center">
        <div className="inline-block rounded-full bg-accent-subtle px-4 py-1.5 text-small font-medium text-accent-dark border border-accent-light mb-6">
          الموقع الرسمي المعتمد
        </div>
        <h1 className="text-h1 font-bold text-dark mb-4">
          المركز القومي لبحوث السموم البيئية والسريرية
        </h1>
        <p className="text-body text-muted max-w-2xl mx-auto mb-8">
          جامعة القاهرة – تم إعداد البنية التحتية والمحرك التصميمي للموقع بنجاح. سيتم تطوير الأقسام والواجهات تفصيلياً في المراحل القادمة.
        </p>
        <div className="p-4 rounded-md border border-border bg-surface text-small text-muted max-w-md mx-auto shadow-subtle-sm">
          حالة النظام: النظام وجاهز لبناء المكونات (Design System Initialized)
        </div>
      </Container>
    </main>
  );
}
