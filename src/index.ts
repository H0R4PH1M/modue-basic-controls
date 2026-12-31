// src/index.ts: the plugin. The app calls this function each time the plugin starts.
import type { PluginStartup, IPluginWidgetInstance } from '@modue/plugin-types';

import label1x2 from './ui-label1x2';

const plugin: PluginStartup = (configuration, store, log) => {

  configuration.registerLedCluster({name: 'Static LED'}).addLedColors()
  .registerOnInitializeHandler(instance => {
    instance.setLevel(100);
  });

  configuration.registerDisplay({name: 'Label 1x2'})
    .setSize(1, 2)
    .setUI(label1x2, {text: 'Test', fontsize: 18, textcolor: '#f9f9f9'})
    .addInput({key: 'text', name: 'Label'}, 'string')
    .addInput({key: 'fontsize', name: 'Font Size in px'}, 'number',{unit: 'px'})
    .addInput({key: 'textcolor', name: 'Text Color'}, 'string')
    .registerOnConfigurationChangeHandler((configurationProperty, instance: IPluginWidgetInstance) => {
      instance.updateProps?.({text: configurationProperty.key === 'text' ? configurationProperty.value : (instance.configuration as Record<string, unknown> | undefined)?.text
        , fontsize: configurationProperty.key === 'fontsize' ? configurationProperty.value : (instance.configuration as Record<string, unknown> | undefined)?.fontsize
        , textcolor: configurationProperty.key === 'textcolor' ? configurationProperty.value : (instance.configuration as Record<string, unknown> | undefined)?.textcolor});
        
    })
  ;
};

export = plugin;
