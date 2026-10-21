import Roman from './Roman';
import Attribute from '@civ-clone/core-civilization/Attribute';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';

Object.entries({
  people: 'Roman',
  nation: 'Rome',
  colors: ['#5B2A86', '#F0C24B'],
}).forEach(([name, value]: [string, any]): void =>
  attributeRegistryInstance.register(new Attribute(Roman, name, value))
);
