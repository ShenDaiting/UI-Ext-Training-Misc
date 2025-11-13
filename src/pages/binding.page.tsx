import { useEffect, useMemo, useState } from 'react';
import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import type { WeatherMessage } from '@misc/misc.utils';
import { isWeatherMessage } from '@misc/misc.utils';
import { FolderOpen, Link, Puzzle } from 'lucide-react';

import type { ControlNodePropertyPickerValue, SocketValueType } from '@pjnube/flex-sdk';
import {
  ControlNodePropertyPicker,
  isControlNodeCovData,
  useEventBus,
  useNodeCovWatch,
  useTranslation
} from '@pjnube/flex-sdk';
import { Button } from '@pjnube/flex-ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@pjnube/flex-ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@pjnube/flex-ui/dialog';
import { Input } from '@pjnube/flex-ui/input';
import { Label } from '@pjnube/flex-ui/label';

export const BindingPage = () => {
  useNodeCovWatch();
  const { t } = useTranslation(MISC_NAMESPACE);
  const [weatherData, setWeatherData] = useState<WeatherMessage | undefined>();

  const { on, off } = useEventBus();

  useEffect(() => {
    const handler = (data: unknown) => {
      if (!isWeatherMessage(data)) {
        return;
      }

      setWeatherData(data);
    };

    on('ui-training-misc.weather.update', handler);

    return () => off('ui-training-misc.weather.update', handler);
  }, []);

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">{t('misc.binding.title')}</h1>
      <div className="flex gap-4 p-4">
        <BindingCard title="Feature 1" />
        <BindingCard title="Feature 2" />
        <BindingCard title="Feature 3" />
      </div>
      <div className="mt-6 px-4">
        {weatherData ? (
          <div className="text-sm">
            <div className="text-muted-foreground">Latest weather data received:</div>
            <div className="text-lg font-bold">{weatherData.name}</div>
            <div>Temperature: {weatherData.now.temp} °C</div>
            <div>Humidity: {weatherData.now.humidity} %</div>
            <div>Condition: {weatherData.now.text} </div>
          </div>
        ) : (
          'No weather data received yet.'
        )}
      </div>
    </div>
  );
};

const BindingCard = (props: { title: string }) => {
  const { title } = props;

  const [pickerValue, setPickerValue] = useState<ControlNodePropertyPickerValue | undefined>();
  const [open, setOpen] = useState(false);
  const [outputValue, setOutputValue] = useState<SocketValueType | undefined>();

  const { on, off } = useEventBus();

  useEffect(() => {
    const handler = (data: unknown) => {
      if (!isControlNodeCovData(data)) {
        return;
      }
      const field = pickerValue?.property?.name;

      if (!field) {
        return;
      }

      const value = data.properties[field]?.value;

      setOutputValue(value);
    };
    const uid = pickerValue?.node?.uid ?? 0;

    if (uid) {
      on(String(uid), handler);
    }

    return () => {
      if (uid) {
        off(String(uid), handler);
      }
    };
  }, [pickerValue]);

  const displayValue = pickerValue ? `${pickerValue.node?.path} :: ${pickerValue.property?.name}` : '';

  const outputValueDisplay = useMemo(() => {
    if (!pickerValue) {
      return '';
    }
    const field = pickerValue.property?.name ?? '';

    if (field === 'out') {
      return isNumber(outputValue) ? Number(Number(outputValue).toFixed(4)) : outputValue;
    } else {
      return String(pickerValue.node?.properties?.[field]?.value ?? '');
    }
  }, [outputValue, pickerValue]);

  return (
    <Card className="flex-1 p-4">
      <CardContent className="flex flex-col gap-4">
        <CardHeader className="text-center">{title}</CardHeader>
        <div className="flex items-center gap-5 font-normal">
          <Label>Output:</Label> {outputValueDisplay}
        </div>
        <CardFooter className="w-full"></CardFooter>
        <div className="flex w-full items-center gap-4">
          <Label>Binding:</Label>
          <Input readOnly value={displayValue} />
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
              <Button variant="default">
                <Link />
              </Button>
            </DialogTrigger>
            <DialogContent className="flex h-[60vh] max-w-4xl flex-col lg:!max-w-6xl">
              <DialogHeader>
                <DialogTitle>Data Source</DialogTitle>
                <DialogDescription />
              </DialogHeader>
              <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
                <ControlNodePropertyPicker
                  pickerContainerClassName="h-full"
                  Icon={<Puzzle />}
                  IconOpen={<FolderOpen />}
                  pickerValue={pickerValue}
                  setPickerValue={(value) => {
                    // console.log('Selected binding value:', value);
                    setPickerValue(value);
                  }}
                />
              </div>
              <DialogFooter>
                <DialogClose>
                  <Button variant="secondary">Close</Button>
                </DialogClose>
                <Button variant="default" onClick={() => setOpen(false)}>
                  Ok
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
};

const isNumber = (value: unknown) => {
  if (value === undefined || value === null || typeof value === 'boolean') {
    return false;
  } else if (typeof value === 'number') {
    return true;
  }

  const exp = /^[+-]?\d*(\.\d*)?(e[+-]?\d+)?$/;

  return exp.test(String(value));
};
