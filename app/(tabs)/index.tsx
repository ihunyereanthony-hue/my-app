import { mystyles } from '@/Style/main';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <View style={mystyles.container}>
            <Text style={mystyles.title}>
              Login
            </Text>

            <View style={mystyles.card}>
              <View style={mystyles.inputRow}>
              <Image
                source={{ uri: 'data:image/webp;base64,UklGRsoFAABXRUJQVlA4IL4FAAAwNACdASpCAUIBPp1Opk0lpKQiIvU4cLATiWlu/HyY+UpHZ10/qZ/k+0n+l4+wA39aIgV4h/H913ABumaRGZf40PrX2Ev1v6uH7IexB+yQfNQBCKwLX5AVUAQisC1+QFVAEIrAtfkBVQBCKwLX5AVUAQisC1+QFVABrnJ3NCrxKO3hTQisHa0j9jRCKwLX5AUeE2cLFrMQuhV+Ur7C4c1gWvyASGQ0CPkvrbYjhfyAqoAhEsCVlRbqwIelnGAqtWyYRWBEADSkGYJj4YCaIV7R+QFVAEIqkFS2MTl5Y7zzTKMLvOS7kr6OvyAqoAhFYEQtgBWaBvdlatkwisC1+Jtd8OybndO+sIBVQBCJdANTdts4VTzgVmQONBy+3rVB3npKetfkBU7Ol+oaA4flUAFSqL1v7nAUAqoAfWmkbjnxLisC1rU33/D6T/tJhEugMYd9jbB09a/IBA5TEMF0O2S+zStt4VUAQiVpDYuamE1qgCD1t4VbEfVVg7Uf6uziILs4iCy4h2jMKUE6sOawLX5AVUAQisC1+QFVAEIrAtfkBVQBCKwLX5AVOgAA/v5nUAAAeFV4Q6LkgmZnyUUCfeFJOTiIdKlKRQcIiV184/zTaLI3uSayWoI5W2CQJk1Q/LEZvjnHYbl7V6I2I+0KfRaHT6YLB+DjxB3BV0EeY1akTYJS0i6s/IJivtKJ/yN5o+JiA/CeYtyucbiPyfLG0FynX3fBDslsLRUd71nyYxJiecKdyXpsa8tM8JLu1dt4TpafycdMQitqgBrw+mxJB2qKvT1hlOWmzwQPSY4+qwt3Q+dkJkYdIxR2z1mwxBEPxS7BpZPDU9yzFFOBuoF0b/cMut6nY5czBrlJjqfMmpROyF+EUSy1R7e7gPzOAy/R9jqZPMkEiSDcoPAKrCuSSBFPzpDr9KDvT/G6O1ZvMU6aZUh4+fa915lGBuPpmEnW2PcqLjviAmO0obnSVBX5Ozmn0Gfsa0xPL1EnwY0CP9LZg11Rrrz81OGZNFQd52F8ATUTubaJiLc2CCEggyHatPmUpUH63CPy+ZOaW0FrbtUfbQhwd3Xui9g5zPWToT3Hn/J6m2Pfc/f/wXZhCyTsa2vjUaV2rrKmYeIoPQCpV0w6k3bAAg9VyTVpdeyL0vnw4sKKc+4nV4HoXlZFAVlwgZQWVzlLSt51g1urBw9CRa+7V+yChL0qrVZKNiakFcRsqkfk05pQeAAKt/6HRIWTG6HIGHu4XGFGWHUHyB/NMmg7PqgU6R1Wo/EAHf69GSisW12xjzf+U3kJpoqdnBxMeXmF/dFjDZjZH8Z/lVTBVEwqMYGlBu3h17fn/g7kNmHQumryZ74hW3FdrGBtu22ca9AfKC4caY8kdh6E9CGCGBTZB9B4+nHLL2uZBZIJz6KDCSw7UdVxlSu2QWg60tsfUJ641wNAzqs2O3weywOgzywMm0FQwHzNMBsJe2A53Kd1nnlBl4VP0Bm9JiovcZN5tBX0J2UagtHJd/rdpOKgSKy/nu5b9MbCEHfz2+k+M4j6PSoT47oOfXAqb8BgTgJek7hTaCBNxZo8LkVw+UKddbPegSbfbQ+co6tV6ernBzL6YjQLlo10g6zjOUcMamf5cIzLsoaDaaUKa2PEdFYN7ivcTXfT5w6BZPuyQ+lctoiIyF0JH28O9htTccFUySyJoCWUCclT5KGbCk7qv1PZnoD4/zq2JXTcpa9oIx+ByDvibIE/nJU3EkJdsj01KgPQJtskicjcT/JwBFgU01IpIiDslDgoyRykY7Gw4c9e/Zvt4jRUjGFSNn8ObzhfEvDlm+qdPYc3iPL2ko6C3ei2kzM2734l6UwwnXwxWfuPVKvxTvcjgux5jFTzVzUW0pgfgRzBzq8pQWf80WOIMgP9nC3ZJqutMEDz+I8jWgPBo/XQIDigUUZHPiVlDN9EiqVU8pU9tbr6zP1EWRhpl+AAAAA=' }}
                style={mystyles.image}
              />
              <TextInput placeholder='Username' style={mystyles.input} />
            </View>

        <View style={mystyles.inputRow}>
          <Image
          source={{uri: 'https://th.bing.com/th?q=Font+Awesome+Icons+Lock+SVG&w=120&h=120&c=1&rs=1&qlt=70&r=0&o=7&cb=1&dpr=1.5&pid=InlineBlock&rm=3&mkt=en-WW&cc=NG&setlang=en&adlt=moderate&t=1&mw=247'}}
          style={mystyles.image}
          />
          <TextInput placeholder='Password' secureTextEntry={!showPassword} 
          value={password} 
          onChangeText={setPassword}
          style={mystyles.input}
          />

            </View>
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Text style={mystyles.showPassword}>{showPassword ? 'Hide Password' : 'Show Password'}</Text>
            </Pressable>
            </View>
            
        <Pressable onPress={() => alert('Login button pressed')}
          style={({ pressed }) => [
          mystyles.button,
          pressed && mystyles.buttonPressed
        ]}
        >
          <Text style= {mystyles.buttonText}>Login</Text>
        </Pressable>
        
      </View>
    </ScrollView>
  </SafeAreaView>
</SafeAreaProvider>
  );
}
