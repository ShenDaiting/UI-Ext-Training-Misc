import { useState } from 'react';
import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { Minus, Plus } from 'lucide-react';

import { useTranslation } from '@pjnube/flex-sdk';
import { Button } from '@pjnube/flex-ui/button';
import { Card, CardContent } from '@pjnube/flex-ui/card';
import { Input } from '@pjnube/flex-ui/input';
import { Label } from '@pjnube/flex-ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@pjnube/flex-ui/tabs';

export const CounterPage = () => {
  const { t } = useTranslation(MISC_NAMESPACE);
  const [counterOdd, setCounterOdd] = useState<number>(1);
  const [counterEven, setCounterEven] = useState<number>(0);

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">{t('misc.counter.title')}</h1>

      <Tabs defaultValue="counterOdd">
        <TabsList>
          <TabsTrigger value="counterOdd" className="w-40">
            {t('misc.counter.counterOdd')}
          </TabsTrigger>
          <TabsTrigger value="counterEven" className="w-40">
            {t('misc.counter.counterEven')}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="counterOdd">
          <Card>
            <CardContent className="p-4">
              <div className="flex w-56 flex-col items-center gap-4">
                <Label>{t('misc.counter.counterOdd')}</Label>
                <Input value={counterOdd} className="h-20 text-center !text-4xl font-bold" readOnly />
                <div className="flex gap-4">
                  <Button variant="secondary" onClick={() => setCounterOdd((prev) => prev - 2)}>
                    <Minus />
                  </Button>
                  <Button variant="default" onClick={() => setCounterOdd((prev) => prev + 2)}>
                    <Plus />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="counterEven">
          <Card>
            <CardContent className="p-4">
              <div className="flex w-56 flex-col items-center gap-4">
                <Label>{t('misc.counter.counterEven')}</Label>
                <Input value={counterEven} className="h-20 text-center !text-4xl font-bold" readOnly />
                <div className="flex gap-4">
                  <Button variant="secondary" onClick={() => setCounterEven((prev) => prev - 2)}>
                    <Minus />
                  </Button>
                  <Button variant="default" onClick={() => setCounterEven((prev) => prev + 2)}>
                    <Plus />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
